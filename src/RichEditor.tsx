import React, { useRef, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export const RichEditor = ({ html, onChange }: { html: string, onChange: (html: string) => void }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const isEditing = useRef(false);

  useEffect(() => {
    // Only update innerHTML if not actively typing to prevent cursor reset
    if (editorRef.current && !isEditing.current && editorRef.current.innerHTML !== html) {
      editorRef.current.innerHTML = html;
    }
  }, [html]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const insertImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        if (editorRef.current) {
          editorRef.current.focus();
          document.execCommand('insertImage', false, url);
          // Apply some styles to the inserted image
          const imgs = editorRef.current.getElementsByTagName('img');
          for (let i = 0; i < imgs.length; i++) {
            if (!imgs[i].classList.contains('rich-img')) {
              imgs[i].classList.add('rich-img');
              imgs[i].style.maxWidth = '100%';
              imgs[i].style.borderRadius = '0.5rem';
              imgs[i].style.marginTop = '0.5rem';
              imgs[i].style.marginBottom = '0.5rem';
            }
          }
          handleInput();
        }
      }
    };
    input.click();
  };

  return (
    <div className="flex-1 flex flex-col pt-2 bg-slate-50 border border-slate-100 rounded-[2rem] overflow-hidden focus-within:border-brand/40 focus-within:ring-4 focus-within:ring-brand/10 transition-all">
      <div className="flex items-center px-4 pb-2 border-b border-slate-200">
        <button onClick={insertImage} className="p-2 text-slate-400 hover:text-brand hover:bg-white rounded-xl transition-all" title="插入图片">
          <ImageIcon className="w-4 h-4" />
        </button>
      </div>
      <div 
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onFocus={() => isEditing.current = true}
        onBlur={() => isEditing.current = false}
        className="p-5 flex-1 text-sm text-slate-600 leading-relaxed outline-none min-h-[120px] overflow-y-auto"
      />
    </div>
  );
};
