import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

export default function MarkdownContent({
                                            content
                                        }: {
    content: string
}) {
    return (
        <div className="
            prose
            prose-sm
            prose-neutral
            dark:prose-invert
            max-w-none
            min-w-0
            [overflow-wrap:anywhere]
        ">
            <Markdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeSanitize]}
            >
                {content}
            </Markdown>
        </div>
    );
}