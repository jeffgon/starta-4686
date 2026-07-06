import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Upload, FileText, Loader2 } from "lucide-react";
import { AppShell } from "../../components/app/sidebar";
import { RiskBadge } from "../../components/app/risk-badge";
import { api } from "../../lib/api";

export default function LeasesPage() {
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const leases = useQuery({
    queryKey: ["leases"],
    queryFn: async () => (await api.leases.$get()).json(),
  });

  const createLease = useMutation({
    mutationFn: async (data: { fileName: string; fileKey: string }) => {
      const res = await api.leases.$post({ json: data });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["leases"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] });
      queryClient.invalidateQueries({ queryKey: ["critical-dates"] });
      if (data.lease) navigate(`/app/leases/${data.lease.id}`);
    },
  });

  const handleFile = async (file: File) => {
    setUploading(true);
    try {
      const presign = await api.upload.presign.$post({
        json: { filename: file.name, contentType: file.type || "application/pdf" },
      });
      const { url, key } = await presign.json();

      await fetch(url, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type || "application/pdf" },
      });

      await createLease.mutateAsync({ fileName: file.name, fileKey: key });
    } finally {
      setUploading(false);
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl text-white">Leases</h1>
            <p className="mt-1 text-sm text-[#6c6d80]">Upload a lease PDF and Strata will abstract it automatically.</p>
          </div>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`mt-8 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
            dragActive ? "border-[#3b6cf6] bg-[#3b6cf6]/5" : "border-[#232b32] bg-[#12181d] hover:bg-[#1a2128]"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
              e.target.value = "";
            }}
          />
          {uploading || createLease.isPending ? (
            <>
              <Loader2 className="size-8 animate-spin text-[#3b6cf6]" />
              <p className="text-sm text-white">Uploading and analyzing lease…</p>
            </>
          ) : (
            <>
              <Upload className="size-8 text-[#6c6d80]" />
              <p className="text-sm text-white">Drag & drop a lease PDF, or click to browse</p>
              <p className="text-xs text-[#6c6d80]">PDF up to 25MB</p>
            </>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-[#232b32] bg-[#12181d]">
          <div className="border-b border-[#232b32] px-6 py-4">
            <h2 className="text-sm font-medium text-white">All Leases</h2>
          </div>
          {leases.isLoading ? (
            <div className="p-6 text-sm text-[#6c6d80]">Loading…</div>
          ) : (leases.data?.leases ?? []).length === 0 ? (
            <div className="p-10 text-center text-sm text-[#6c6d80]">No leases yet. Upload one above to get started.</div>
          ) : (
            <div className="divide-y divide-[#232b32]">
              {(leases.data?.leases ?? []).map((lease) => (
                <Link key={lease.id} to={`/app/leases/${lease.id}`}>
                  <div className="flex cursor-pointer items-center justify-between px-6 py-4 hover:bg-[#1a2128]">
                    <div className="flex items-center gap-3">
                      <FileText className="size-4 text-[#6c6d80]" />
                      <div>
                        <p className="text-sm font-medium text-white">{lease.propertyName}</p>
                        <p className="text-xs text-[#6c6d80]">{lease.tenantName} · {lease.fileName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {lease.status === "processing" ? (
                        <span className="text-xs text-[#f59e0b]">Processing…</span>
                      ) : (
                        <RiskBadge level={lease.riskScore} />
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
