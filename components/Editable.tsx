import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

interface EditableTextProps {
  id: string;
  defaultContent: string;
  tag?: React.ElementType;
  className?: string;
  multiline?: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({
  id,
  defaultContent,
  tag: Tag = 'div',
  className = '',
  multiline = false,
}) => {
  const { content, updateContent, isEditMode, registerContent } = useContent();
  const [value, setValue] = useState(content[id] || defaultContent);
  const elementRef = useRef<HTMLElement>(null);

  // Register default content
  useEffect(() => {
    registerContent(id, defaultContent);
  }, [id, defaultContent, registerContent]);

  // Sync with context if it changes elsewhere
  useEffect(() => {
    if (content[id] && content[id] !== value) {
      setValue(content[id]);
    }
  }, [content, id]);

  const handleBlur = () => {
    if (elementRef.current) {
      const newValue = elementRef.current.innerText;
      if (newValue !== value) {
        setValue(newValue);
        updateContent(id, newValue);
      }
    }
  };

  if (isEditMode) {
    return (
      <Tag
        ref={elementRef as any}
        contentEditable
        suppressContentEditableWarning
        onBlur={handleBlur}
        className={`${className} outline-none border-2 border-dashed border-blue-400 hover:bg-blue-50/10 min-w-[20px] transition-all rounded`}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    );
  }

  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: value }}
    />
  );
};

interface EditableImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  id: string;
  defaultSrc: string;
}

export const EditableImage: React.FC<EditableImageProps> = ({
  id,
  defaultSrc,
  className,
  alt,
  ...props
}) => {
  const { content, isEditMode, setEditingImage, registerContent } = useContent();
  const currentSrc = content[id] || defaultSrc;

  useEffect(() => {
    registerContent(id, defaultSrc);
  }, [id, defaultSrc, registerContent]);

  const handleClick = () => {
    if (!isEditMode) return;
    setEditingImage({ id, src: currentSrc });
  };

  return (
    <div className={`relative ${isEditMode ? 'cursor-pointer group' : ''}`} onClick={handleClick}>
      <img src={currentSrc} alt={alt} className={className} {...props} />
      {isEditMode && (
        <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 border-dashed opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="bg-white text-black text-xs px-2 py-1 rounded shadow">Edit Image</span>
        </div>
      )}
    </div>
  );
};

interface EditableBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  defaultImage: string;
  gradient?: string; // e.g. "linear-gradient(...), "
}

export const EditableBackground: React.FC<EditableBackgroundProps> = ({
  id,
  defaultImage,
  gradient = '',
  className,
  style,
  children,
  ...props
}) => {
  const { content, isEditMode, setEditingImage, registerContent } = useContent();
  const currentImage = content[id] || defaultImage;

  useEffect(() => {
    registerContent(id, defaultImage);
  }, [id, defaultImage, registerContent]);

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingImage({ id, src: currentImage });
  };

  const bgStyle = {
    ...style,
    backgroundImage: `${gradient}url("${currentImage}")`,
  };

  return (
    <div
      className={`${className} ${isEditMode ? 'relative ring-2 ring-offset-2 ring-transparent hover:ring-blue-400' : ''}`}
      style={bgStyle}
      {...props}
    >
      {children}
       {isEditMode && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-[50] bg-blue-600 text-white text-xs px-3 py-1.5 rounded shadow-lg hover:bg-blue-700 transition-all cursor-pointer border border-white/20 font-bold"
        >
          Bg Edit
        </button>
      )}
    </div>
  );
};

interface EditableLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  id: string;
  defaultHref: string;
}

export const EditableLink: React.FC<EditableLinkProps> = ({
  id,
  defaultHref,
  className,
  children,
  onClick,
  ...props
}) => {
  const { content, isEditMode, setEditingLink, registerContent } = useContent();
  const currentHref = content[id] || defaultHref;
  const isInternal = currentHref.startsWith('/');

  useEffect(() => {
    registerContent(id, defaultHref);
  }, [id, defaultHref, registerContent]);

  const handleEditLink = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingLink({ id, href: currentHref });
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isEditMode) {
      e.preventDefault();
    }
    if (onClick) onClick(e);
  };

  const contentElement = (
    <>
      {children}
      {isEditMode && (
        <span
          onClick={handleEditLink}
          className="absolute -top-3 -right-3 z-[60] bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded cursor-pointer shadow-md hover:bg-green-700 opacity-90 hover:opacity-100 transition-opacity border border-white"
          title="Edit Link URL"
        >
          LINK
        </span>
      )}
    </>
  );

  const wrapperClass = `${className || ''} ${isEditMode ? 'relative group/link' : ''}`;

  if (isInternal) {
    return (
      <Link to={currentHref} className={wrapperClass} onClick={handleClick as any} {...(props as any)}>
        {contentElement}
      </Link>
    );
  }

  return (
    <a href={currentHref} className={wrapperClass} onClick={handleClick} {...props}>
      {contentElement}
    </a>
  );
};
