import type { Variants } from 'framer-motion';

// Standard Fade Up (Entrance)
export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

// Simple Fade
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.4 }
    }
};

// Stagger Container (Parent)
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

// Scale In (Modals/Cards)
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { type: "spring", stiffness: 300, damping: 30 }
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.2 }
    }
};

// Slide In (Menus)
export const slideDown: Variants = {
    hidden: { opacity: 0, height: 0, overflow: 'hidden' },
    visible: {
        opacity: 1,
        height: 'auto',
        transition: { duration: 0.3, ease: "easeInOut" }
    },
    exit: {
        opacity: 0,
        height: 0,
        transition: { duration: 0.2, ease: "easeInOut" }
    }
};

// Button Tap/Hover
export const buttonClick = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 }
};
