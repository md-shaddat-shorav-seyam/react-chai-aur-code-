import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { Pin, Trash2, Edit3, Check, Palette, GripHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const colors = [
  'bg-yellow-100/90 dark:bg-yellow-900/80',
  'bg-green-100/90 dark:bg-green-900/80',
  'bg-blue-100/90 dark:bg-blue-900/80',
  'bg-pink-100/90 dark:bg-pink-900/80',
  'bg-purple-100/90 dark:bg-purple-900/80',
];

function Note({ initialTitle = "New Note", initialContent = "Start typing here...", onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [isPinned, setIsPinned] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);
  
  const noteRef = useRef(null);

  useEffect(() => {
    // GSAP mount animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        noteRef.current,
        { scale: 0.8, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }
      );
    }, noteRef);

    return () => ctx.revert();
  }, []);

  const handleColorChange = () => {
    setColorIndex((prev) => (prev + 1) % colors.length);
  };

  return (
    <motion.div
      ref={noteRef}
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(0,0,0,0.15)" }}
      className={cn(
        "relative w-72 min-h-[250px] rounded-xl shadow-lg flex flex-col backdrop-blur-sm border border-white/40 dark:border-white/10 overflow-hidden transition-colors duration-300",
        colors[colorIndex],
        isPinned ? "z-50" : "z-10"
      )}
      style={{ touchAction: "none" }}
    >
      {/* Header / Drag Handle */}
      <div className="flex items-center justify-between p-3 border-b border-black/5 dark:border-white/5 cursor-grab active:cursor-grabbing bg-black/5 dark:bg-white/5">
        <GripHorizontal className="size-4 text-black/40 dark:text-white/40" />
        
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon-xs" 
            onClick={() => setIsPinned(!isPinned)}
            className={cn("rounded-full", isPinned && "text-primary bg-primary/10")}
          >
            <Pin className={cn("size-3.5", isPinned && "fill-current")} />
          </Button>
          <Button 
            variant="ghost" 
            size="icon-xs" 
            onClick={handleColorChange}
            className="rounded-full"
          >
            <Palette className="size-3.5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon-xs" 
            onClick={onDelete}
            className="rounded-full hover:bg-destructive/20 hover:text-destructive"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 flex-grow flex flex-col gap-2">
        {isEditing ? (
          <>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="font-semibold text-lg bg-transparent border-b border-black/20 dark:border-white/20 focus:outline-none focus:border-black/50 dark:focus:border-white/50 px-1 placeholder-black/30 dark:placeholder-white/30"
              placeholder="Title..."
              autoFocus
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full flex-grow bg-transparent resize-none focus:outline-none px-1 py-2 text-sm placeholder-black/30 dark:placeholder-white/30"
              placeholder="Note content..."
            />
          </>
        ) : (
          <>
            <h3 className="font-semibold text-lg px-1 truncate text-black/80 dark:text-white/90">{title}</h3>
            <p className="px-1 py-2 text-sm whitespace-pre-wrap flex-grow overflow-y-auto text-black/70 dark:text-white/80">
              {content}
            </p>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 pt-0 flex justify-end">
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={() => setIsEditing(!isEditing)}
          className="rounded-full shadow-sm bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 text-xs text-black/80 dark:text-white/90 border-0"
        >
          {isEditing ? (
            <>
              <Check className="size-3 mr-1" /> Done
            </>
          ) : (
            <>
              <Edit3 className="size-3 mr-1" /> Edit
            </>
          )}
        </Button>
      </div>
      
      {/* Pinned visual indicator */}
      {isPinned && (
         <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-red-500/80 shadow-sm pointer-events-none" />
      )}
    </motion.div>
  );
}

export default Note;