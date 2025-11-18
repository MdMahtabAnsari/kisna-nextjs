import DOMPurify from 'dompurify';
import parse from 'html-react-parser';

interface StringToHtmlProps {
    htmlString: string;
    className?: string;
}

export const Description = ({ htmlString, className }: StringToHtmlProps) => {
    const cleanString = (str: string): string => {
        let result = str.trim();

        // Handle JSON-stringified content
        try {
            if ((result.startsWith('"') && result.endsWith('"')) ||
                (result.startsWith("'") && result.endsWith("'"))) {
                result = JSON.parse(result);
            }
        } catch {
            // Manual cleanup if JSON.parse fails
            if (result.startsWith('"') && result.endsWith('"')) {
                result = result.slice(1, -1).replace(/\\"/g, '"');
            } else if (result.startsWith("'") && result.endsWith("'")) {
                result = result.slice(1, -1).replace(/\\'/g, "'");
            }
        }

        return result;
    };

    const processedString = cleanString(htmlString);
    const cleanHtml = DOMPurify.sanitize(processedString);

    return <div className={className}>{parse(cleanHtml)}</div>;
};