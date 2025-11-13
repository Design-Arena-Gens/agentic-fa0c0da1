"use client";

import { useState } from "react";
import {
  generatePrompt,
  type GenerationOptions,
  type GenerationResult,
} from "@/lib/promptGenerator";

const defaultOptions: GenerationOptions = {
  includeVoiceover: true,
  includeDialogue: false,
  includeThumbnail: true,
  includeCaptions: true,
  includeMusic: true,
  sceneCount: 4,
};

const quickIdeas = [
  "A lone astronaut returns to an overgrown Earth",
  "Street photographers chasing storms in Tokyo",
  "Two sisters reopening their seaside diner after decades",
  "An aging lighthouse keeper guarding a secret flare",
];

type OptionKey = keyof GenerationOptions;
type ToggleableOption = Exclude<OptionKey, "sceneCount">;

export default function Home() {
  const [idea, setIdea] = useState("");
  const [options, setOptions] = useState<GenerationOptions>(defaultOptions);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleOption = (key: ToggleableOption) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSceneCountChange = (value: number) => {
    const nextValue = Math.max(3, Math.min(6, value));
    setOptions((prev) => ({
      ...prev,
      sceneCount: nextValue,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsGenerating(true);
    try {
      const generated = generatePrompt(idea, options);
      setResult(generated);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-24 pt-16">
        <header className="space-y-3 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
            Cinematic Prompt Architect
          </p>
          <h1 className="text-4xl font-semibold sm:text-5xl">
            Turn raw ideas into film-ready text-to-video prompts.
          </h1>
          <p className="max-w-2xl text-base text-slate-300">
            Feed an idea, pick your extras, and get a storyboard-grade
            breakdown with a polished master prompt. Short sentences, rich
            visuals.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="space-y-2">
              <label
                htmlFor="idea"
                className="text-sm font-medium uppercase tracking-[0.2em] text-slate-300"
              >
                Core Idea
              </label>
              <textarea
                id="idea"
                required
                placeholder="Example: A pianist loses their hearing but learns to feel music through city vibrations."
                value={idea}
                onChange={(event) => setIdea(event.target.value)}
                rows={6}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                Optional Add-ons
              </p>
              <div className="space-y-2">
                <ToggleRow
                  label="Voiceover Script"
                  checked={options.includeVoiceover}
                  onChange={() => toggleOption("includeVoiceover")}
                />
                <ToggleRow
                  label="Dialogue Beats"
                  checked={options.includeDialogue}
                  onChange={() => toggleOption("includeDialogue")}
                />
                <ToggleRow
                  label="Thumbnail Prompt"
                  checked={options.includeThumbnail}
                  onChange={() => toggleOption("includeThumbnail")}
                />
                <ToggleRow
                  label="Captions & Tags"
                  checked={options.includeCaptions}
                  onChange={() => toggleOption("includeCaptions")}
                />
                <ToggleRow
                  label="Music Direction"
                  checked={options.includeMusic}
                  onChange={() => toggleOption("includeMusic")}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="scenes"
                className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400"
              >
                Scene Count
              </label>
              <input
                id="scenes"
                type="range"
                min={3}
                max={6}
                value={options.sceneCount}
                onChange={(event) =>
                  handleSceneCountChange(Number(event.target.value))
                }
                className="mt-2 w-full accent-sky-500"
              />
              <p className="mt-2 text-xs text-slate-400">
                {options.sceneCount} cinematic beats
              </p>
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-950 transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300/50 disabled:opacity-50"
            >
              {isGenerating ? "Crafting..." : "Generate Prompt"}
            </button>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                Try A Spark
              </p>
              <ul className="grid gap-2 text-sm text-slate-300">
                {quickIdeas.map((sample) => (
                  <li key={sample}>
                    <button
                      type="button"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-left transition hover:border-sky-400 hover:text-slate-100"
                      onClick={() => setIdea(sample)}
                    >
                      {sample}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </form>

          <div className="space-y-6">
            {error && (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            )}

            {result ? (
              <article className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-[0_20px_80px_-40px_rgba(15,112,255,0.6)]">
                <header className="space-y-2 border-b border-white/10 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
                    Video Concept
                  </p>
                  <h2 className="text-2xl font-semibold">{result.title}</h2>
                  <p className="text-sm text-slate-300">{result.logline}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-300">
                    <span className="rounded-full border border-white/10 px-3 py-1 uppercase tracking-[0.3em]">
                      Mood: {result.mood}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 uppercase tracking-[0.3em]">
                      Style: {result.style}
                    </span>
                  </div>
                </header>

                <section className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                    Scene Breakdown
                  </h3>
                  <div className="space-y-4">
                    {result.scenes.map((scene, index) => (
                      <div
                        key={`${scene.title}-${index}`}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                      >
                        <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
                          Scene {index + 1}: {scene.title}
                        </h4>
                        <dl className="mt-3 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                          <InfoRow label="Setting" value={scene.setting} />
                          <InfoRow label="Camera Angle" value={scene.cameraAngle} />
                          <InfoRow
                            label="Camera Movement"
                            value={scene.cameraMovement}
                          />
                          <InfoRow
                            label="Character Actions"
                            value={scene.characterActions}
                          />
                          <InfoRow label="Lighting" value={scene.lighting} />
                          <InfoRow label="Colors" value={scene.colors} />
                          <InfoRow label="Atmosphere" value={scene.atmosphere} />
                          <InfoRow
                            label="Important Objects"
                            value={scene.importantObjects}
                          />
                        </dl>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                    Full Text-to-Video Prompt
                  </h3>
                  <pre className="whitespace-pre-wrap rounded-2xl border border-sky-400/20 bg-slate-950/80 p-5 text-sm leading-relaxed text-slate-100">
                    {result.fullPrompt}
                  </pre>
                </section>

                {result.voiceoverScript && (
                  <section className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                      Voiceover Script
                    </h3>
                    <ol className="space-y-2 text-sm text-slate-200">
                      {result.voiceoverScript.map((line, index) => (
                        <li
                          key={`voiceover-${index}`}
                          className="rounded-xl bg-white/[0.04] px-4 py-3"
                        >
                          Scene {index + 1}: {line}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {result.dialogue && (
                  <section className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                      Dialogue
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-200">
                      {result.dialogue.map((beat, index) => (
                        <li
                          key={`${beat.speaker}-${index}`}
                          className="rounded-xl bg-white/[0.04] px-4 py-3"
                        >
                          <span className="font-semibold uppercase tracking-[0.2em] text-sky-300">
                            {beat.speaker}:
                          </span>{" "}
                          {beat.line}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {result.thumbnailPrompt && (
                  <section className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                      Thumbnail / Poster Prompt
                    </h3>
                    <p className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                      {result.thumbnailPrompt}
                    </p>
                  </section>
                )}

                {(result.captions || result.tags) && (
                  <section className="grid gap-4 md:grid-cols-2">
                    {result.captions && (
                      <div className="space-y-2">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                          Captions
                        </h3>
                        <ul className="space-y-2 text-sm text-slate-200">
                          {result.captions.map((caption, index) => (
                            <li
                              key={`caption-${index}`}
                              className="rounded-xl bg-white/[0.04] px-4 py-3"
                            >
                              {caption}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {result.tags && (
                      <div className="space-y-2">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                          Tags
                        </h3>
                        <div className="flex flex-wrap gap-2 text-xs text-slate-200">
                          {result.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 px-3 py-1"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {result.musicStyle && (
                  <section className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                      Music Direction
                    </h3>
                    <p className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                      {result.musicStyle}
                    </p>
                  </section>
                )}
              </article>
            ) : (
              <div className="flex h-full min-h-[320px] flex-col justify-center gap-4 rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
                <p>Describe an idea and craft your cinematic blueprint.</p>
                <p>Outputs stay concise, visual, and production ready.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

type ToggleRowProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

function ToggleRow({ label, checked, onChange }: ToggleRowProps) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-sky-500"
      />
    </label>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div>
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
      <p className="text-sm text-slate-200">{value}</p>
    </div>
  );
}
