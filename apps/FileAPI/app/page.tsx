"use client";

import { useState } from "react";
import Link from "next/link";
import { SignUpButton, useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, FileImage, FilePdf, Queue, UploadSimple } from "@phosphor-icons/react";
import { registerUser } from "@/actions";
import { useToast } from "@/components/ui/toast-context";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { CircleNotch } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/HomePage/Reveal";

function StartButton({ className = "" }: { className?: string }) {
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();
  const [busy, setBusy] = useState(false);

  const start = async () => {
    if (!isSignedIn) return;
    setBusy(true);
    try {
      await registerUser();
      router.push("/project");
    } catch {
      showToast("error", "Workspace setup failed", "Please try again.", 5000);
      setBusy(false);
    }
  };

  const buttonChildren = (
    <>
      {busy ? "Setting up…" : "Try RelayPipe"}
      <ArrowRight size={17} weight="bold" aria-hidden="true" />
    </>
  );
  const disabledChildren = (
    <>
      {busy ? (
        <>
          <CircleNotch weight="bold" className="size-5 animate-spin" />
          Setting things up…
        </>
      ) : (
        <>
          Upload a file
          <ArrowRight weight="bold" className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
        </>
      )}
    </>
  );

  return isSignedIn ? (
    <button className={cn(
      "rp-button",
      "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 text-base font-semibold text-primary-foreground shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_35%,transparent),0_12px_32px_-12px_color-mix(in_oklch,var(--primary)_75%,transparent)] transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_50%,transparent),0_16px_40px_-12px_color-mix(in_oklch,var(--primary)_90%,transparent)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-70 sm:w-auto",
    )} onClick={start} disabled={busy}>{buttonChildren}</button>
  ) : (
    <SignUpButton mode="modal">
      <button className={cn(
        "rp-button",
        "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 text-base font-semibold text-primary-foreground shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_35%,transparent),0_12px_32px_-12px_color-mix(in_oklch,var(--primary)_75%,transparent)] transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_50%,transparent),0_16px_40px_-12px_color-mix(in_oklch,var(--primary)_90%,transparent)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:w-auto",
      )}>Start watching <ArrowRight weight="bold" className="size-5 transition-transform duration-200 group-hover:translate-x-1" /></button>
    </SignUpButton>
  );
}

function PipelinePreview() {
  return (
    <div className="product-window" aria-label="RelayPipe upload and processing interface">
      <div className="window-bar">
        <div className="window-brand"><span className="brand-mark" aria-hidden="true"><span /></span><span>RelayPipe</span></div>
        <span className="window-context">Workspace / Upload</span>
        <span className="window-account">RP</span>
      </div>
      <div className="window-content">
        <aside className="window-nav" aria-label="Workspace navigation">
          <span className="window-nav-label">Workspace</span>
          <span className="window-nav-item is-active"><UploadSimple size={16} /> Upload</span>
          <span className="window-nav-item"><Queue size={16} /> Live pipeline</span>
          <span className="window-nav-label window-nav-label-lower">File types</span>
          <span className="file-kind"><FileImage size={15} /> Images</span>
          <span className="file-kind"><FilePdf size={15} /> Documents</span>
        </aside>
        <div className="upload-panel">
          <div className="upload-heading"><div><span className="ui-eyebrow">New upload</span><h2>Your files</h2></div><span className="size-limit">Up to 50 MB</span></div>
          <div className="drop-zone">
            <span className="upload-icon"><UploadSimple size={21} weight="regular" /></span>
            <strong>Choose a file to process</strong>
            <span>JPEG, PNG, WEBP or PDF</span>
            <span className="drop-control">Select file <ArrowUpRight size={13} /></span>
          </div>
          <div className="pipeline-label"><span>Processing pipeline</span><span>3 stages</span></div>
          <div className="pipeline-stages" aria-label="Three stages: queued, processing, delivered">
            <div className="pipeline-stage"><span className="stage-node"><Check size={12} weight="bold" /></span><span>Queued</span></div>
            <span className="stage-line" />
            <div className="pipeline-stage"><span className="stage-node stage-node-current" /><span>Processing</span></div>
            <span className="stage-line" />
            <div className="pipeline-stage"><span className="stage-node stage-node-empty" /><span>Delivered</span></div>
          </div>
          <div className="window-foot"><span className="live-dot" />Status updates as the file moves</div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { isSignedIn } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="relay-home">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#top" className="wordmark"><span className="brand-mark" aria-hidden="true"><span /></span>RelayPipe</a>
          <div className="nav-links"><a href="#pipeline">Pipeline</a><a href="#features">Features</a><a href="#api">API</a></div>
          <div className="nav-actions">
            {isSignedIn ? <Link className="nav-signin" href="/project">Open workspace</Link> : <SignUpButton mode="modal"><button className="nav-signin">Sign in</button></SignUpButton>}
            <StartButton />
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" data-enter>
          <div className="hero-copy">
            <p className="hero-label"><span className="label-rule" />File processing for apps</p>
            <h1>Move files through a <span>visible pipeline.</span></h1>
            <p className="hero-lead">RelayPipe queues each upload, processes it, and returns the output with its status visible at every stage.</p>
            <div className="hero-actions"><StartButton /> <Link className="text-link" href="/api">Read the API docs <ArrowUpRight size={16} /></Link></div>
            <p className="hero-fact">JPEG, PNG, WEBP and PDF · Up to 50 MB per upload</p>
          </div>
          <div className="hero-visual"><PipelinePreview /></div>
          <a className="scroll-cue" href="#pipeline" aria-label="Scroll to the pipeline section"><span>See the pipeline</span><ArrowDown size={15} /></a>
        </section>

        <section className="content-section pipeline-section" id="pipeline">
          <div className="section-heading">
            <p className="section-kicker">One upload, three stages</p>
            <h2>The file's path stays visible.</h2>
            <p>RelayPipe keeps each job's status attached to the work, from queue to delivered output.</p>
          </div>
          <div className="stage-list">
            <article className="stage-item"><span className="stage-number">01</span><div><h3>Queued</h3><p>The upload is registered and waits for a worker.</p></div><span className="stage-state">Waiting for a worker</span></article>
            <article className="stage-item"><span className="stage-number">02</span><div><h3>Processing</h3><p>A worker picks up the job and processes the file.</p></div><span className="stage-state">Worker running</span></article>
            <article className="stage-item"><span className="stage-number">03</span><div><h3>Delivered</h3><p>The job returns its result and completion status.</p></div><span className="stage-state stage-state-done"><Check size={13} /> Output ready</span></article>
          </div>
        </section>

        <section className="content-section feature-section" id="features">
          <div className="section-heading">
            <p className="section-kicker">Built into the flow</p>
            <h2>File jobs, with their state attached.</h2>
            <p>Use the workspace to upload by hand, or call the same pipeline over HTTP.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-item">
              <SectionHeading
                eyebrow="Features"
                title={
                  <>
                    Everything you need to{" "}
                    <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                      see your files through.
                    </span>
                  </>
                }
                description="A pipeline that shows its work — built on the pieces real file systems are made of."
              />
            </article>
            <article className="feature-item">
              <SectionHeading
                eyebrow="Features"
                title={
                  <>
                    Real infrastructure{" "}
                    <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                      .
                    </span>
                  </>
                }
                description="Files are stored in S3, jobs run through a Redis queue, and workers process them. This is the real thing, not a simulation."
              />
            </article>
            <article className="feature-item">
              <SectionHeading
                eyebrow="Features"
                title={
                  <>
                    Files you already use{" "}
                    <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                      .
                    </span>
                  </>
                }
                description="JPEG, PNG, WEBP, and PDF — up to 50 MB each. Drop in what you have; the pipeline handles the rest."
              />
            </article>
            <article className="feature-item">
              <SectionHeading
                eyebrow="Features"
                title={
                  <>
                    Progress you can trust{" "}
                    <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                      .
                    </span>
                  </>
                }
                description="Every step reports its status. If something fails, it tells you exactly what went wrong and lets you retry."
              />
            </article>
            <article className="feature-item">
              <SectionHeading
                eyebrow="Features"
                title={
                  <>
                    REST API + playground{" "}
                    <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                      .
                    </span>
                  </>
                }
                description="Drive the pipeline programmatically through the interactive docs — init, upload, and track jobs with plain HTTP."
              />
            </article>
            <article className="feature-item">
              <SectionHeading
                eyebrow="Features"
                title={
                  <>
                    Auth built in{" "}
                    <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                      .
                    </span>
                  </>
                }
                description="Sign in with your account and every job is tracked to you. Your uploads, your pipeline, your history."
              />
            </article>
          </div>
        </section>

        <section className="api-section" id="api">
          <div className="api-copy">
            <p className="section-kicker">For application code</p>
            <h2>Send files through the API.</h2>
            <p>Initialize a job, upload to its signed S3 URL, then submit the upload to the pipeline. The interactive API reference lists the available procedures.</p>
            <Link href="/api" className="text-link">Open the API reference <ArrowUpRight size={16} /></Link>
          </div>
          <div className="api-flow" aria-label="API upload sequence">
            <div><span>01</span><strong>Initialize job</strong><code>relaypipe.fileinit</code></div>
            <ArrowRight size={16} />
            <div><span>02</span><strong>Upload file</strong><code>Signed S3 URL</code></div>
            <ArrowRight size={16} />
            <div><span>03</span><strong>Submit job</strong><code>relaypipe.fileupload</code></div>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-copy">
            <p className="section-kicker">RelayPipe</p>
            <h2>Put a file through the pipeline.</h2>
            <p>Start with an upload in the workspace or connect through the API reference.</p>
            <div className="hero-actions"><StartButton /><Link className="text-link" href="/api">Read the API docs <ArrowUpRight size={16} /></Link></div>
          </div>
          <div className="closing-mark" aria-hidden="true"><span className="brand-mark brand-mark-large"><span /></span></div>
        </section>
      </main>
      <footer className="site-footer">
        <a href="#top" className="wordmark"><span className="brand-mark" aria-hidden="true"><span /></span>RelayPipe</a>
        <span>File processing for apps</span>
        <nav aria-label="Footer navigation">
          <a href="#pipeline">Pipeline</a>
          <a href="#features">Features</a>
          <Link href="/api">API reference</Link>
        </nav>
        <span className="copyright">© {new Date().getFullYear()} RelayPipe — every file tells its own story</span>
      </footer>
    </div>
  );
}
