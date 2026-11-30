import { demos } from "@/app/demo/[name]/index";
import { Renderer } from "@/app/demo/[name]/renderer";
import { CodeBlock } from "@/components/code-block";
import DemoTab from "@/components/demo-tab";
import InstallationCodeBlock from "@/components/docsite/installation-code-block";
import { SectionAnchorLink } from "@/components/docsite/section-anchor-link";
import { blokDemoCodeFilesByName } from "@/lib/docsite/blok-demo-code-files";
import type { docsiteRegistry } from "@/lib/docsite/docsite-registry";
import { loadDemoCodeFiles } from "@/lib/docsite/load-demo-code-files";
import { loadFromRegistry } from "@/lib/docsite/load-from-registry";
import { cn } from "@/lib/utils";
import { notFound } from "next/navigation";
import React, { type ComponentType } from "react";
import type { ReactNode } from "react";

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(demos).map((name) => ({ name }));
}

const baseUrl = process.env.NEXT_PUBLIC_REGISTRY_URL ?? "";

export default async function DemoPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const demo = demos[name];
  if (!demo) notFound();

  const { preview, installation, usage, components } = demo;

  const registryUrl = `https://${baseUrl}/r/${name}.json`;

  // Default component
  const defaultEntry = await loadFromRegistry(
    preview.defaultComponent as keyof typeof docsiteRegistry,
  );

  if (!defaultEntry) notFound();

  const previewCodeSources =
    preview.codeFiles ?? blokDemoCodeFilesByName[name] ?? [];
  const loadedPreviewCodeFiles =
    previewCodeSources.length > 0
      ? await loadDemoCodeFiles(previewCodeSources)
      : undefined;

  // Examples
  const exampleSections = components
    ? await Promise.all(
        Object.entries(components).map(async ([title, component]) => {
          const entry = await loadFromRegistry(
            component.component as keyof typeof docsiteRegistry,
          );

          if (!entry) return null;

          const exampleCodeSources = component.codeFiles;
          const loadedExampleCodeFiles = exampleCodeSources?.length
            ? await loadDemoCodeFiles(exampleCodeSources)
            : undefined;

          return (
            <div
              key={title}
              id={component.component as string}
              className="flex scroll-mt-20 flex-col gap-6"
            >
              <h2 className="group flex items-center gap-2 font-semibold text-xl">
                {title}
                <SectionAnchorLink
                  id={component.component as string}
                  title={title}
                />
              </h2>
              {component.pre}
              <DemoTab
                code={entry.code}
                codeFiles={loadedExampleCodeFiles}
                component={componentDemo(
                  React.createElement(entry.Component as ComponentType<any>),
                  component.wrapperClassName,
                )}
                componentName={name}
                section="examples"
                exampleId={component.component as string}
                exampleTitle={title}
                previewContentClassName={component.contentClassName}
              />
              {component.post}
            </div>
          );
        }),
      )
    : null;

  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col gap-12 overflow-x-hidden bg-body-bg">
      {/* Preview */}
      {preview.pre}
      <DemoTab
        key={name}
        id="preview"
        code={defaultEntry.code}
        codeFiles={loadedPreviewCodeFiles}
        component={componentDemo(
          React.createElement(defaultEntry.Component as ComponentType<any>),
          preview.wrapperClassName,
        )}
        componentName={name}
        section="main"
        previewContentClassName={preview.contentClassName}
      />
      {preview.post}

      {/* Installation */}
      <div id="installation" className="flex scroll-mt-20 flex-col gap-3">
        <h2 className="group flex items-center gap-2 font-semibold text-3xl">
          Installation
          <SectionAnchorLink id="installation" title="Installation" />
        </h2>
        {installation?.pre}
        <InstallationCodeBlock registryUrl={registryUrl} componentName={name} />
        {installation?.post}
      </div>

      {/* Usage */}
      {usage && (
        <div id="usage" className="flex scroll-mt-20 flex-col gap-3">
          <h2 className="group flex items-center gap-2 font-semibold text-3xl">
            Usage
            <SectionAnchorLink id="usage" title="Usage" />
          </h2>
          {usage.pre}
          {usage.usage.map((code: string, index: number) => (
            <CodeBlock
              key={index}
              code={code}
              ariaLabel={
                usage.usage.length > 1
                  ? `${name} usage code ${index + 1}`
                  : `${name} usage code`
              }
              copyCodeContext={{ section: "usage", page_name: name }}
            />
          ))}
          {usage.post}
        </div>
      )}

      {/* Examples */}
      {exampleSections && (
        <div id="examples" className="flex scroll-mt-20 flex-col gap-9">
          <div className="flex flex-col gap-6">
            <h2 className="group flex items-center gap-2 font-semibold text-3xl">
              Examples
              <SectionAnchorLink id="examples" title="Examples" />
            </h2>
            <p className="text-sm text-muted-foreground">
              The following are examples of our {name} components.
            </p>
          </div>
          {exampleSections}
        </div>
      )}
    </div>
  );
}

const componentDemo = (component: ReactNode, wrapperClassName?: string) => {
  return (
    <div className={cn("relative min-w-0 overflow-hidden", wrapperClassName)}>
      <Renderer>{component}</Renderer>
    </div>
  );
};
