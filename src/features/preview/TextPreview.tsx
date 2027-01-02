import type { EditorProps } from '@monaco-editor/react';
import Editor from '@monaco-editor/react';
import styled from 'styled-components';

/**
 * Props for the TextPreview component.
 * @typedef {object} Props
 * @property {string} content - The text content to display.
 * @property {string} language - The programming language for syntax highlighting.
 * @property {string} [className] - An optional CSS class for the container.
 * @property {EditorProps['options']} [options] - Optional Monaco Editor options.
 * @property {string} [aria-label] - An optional aria-label for the preview container.
 * @property {string} [data-testid] - An optional data-testid for testing purposes.
 */
type Props = {
  content: string;
  language: string;
  className?: string;
  options?: EditorProps['options'];
  'aria-label'?: string;
  'data-testid'?: string | undefined;
};

const Container = styled.div`
  height: 100%;
`;

const TextPreview = ({
  content,
  language,
  className,
  options,
  'aria-label': ariaLabel,
  'data-testid': dataTestId,
}: Props) => {
  return (
    <Container
      className={className}
      aria-label={ariaLabel}
      data-testid={dataTestId}
    >
      <Editor
        height="100%"
        language={language}
        value={content}
        theme={'ergogen-theme'}
        options={options || { readOnly: true }}
      />
    </Container>
  );
};

export default TextPreview;
