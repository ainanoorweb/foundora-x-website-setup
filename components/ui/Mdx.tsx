import { MDXRemote } from "next-mdx-remote/rsc";
import { slugify } from "@/lib/utils";

const components = {
  h2: (p: React.HTMLAttributes<HTMLHeadingElement>) => <h2 id={slugify(String(p.children))} {...p} />,
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose-x">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
