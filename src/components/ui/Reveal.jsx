import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal — সেকশন/কনটেন্ট স্ক্রলে ভিজিবল হলে সফটভাবে fade + slide-up অ্যানিমেশন দেয়।
 *
 * props:
 *  - children : রিভিল করার কন্টেন্ট
 *  - delay    : অ্যানিমেশন শুরুর বিলম্ব (সেকেন্ড, ডিফল্ট 0)
 *  - y        : কত পিক্সেল নিচ থেকে উপরে উঠে আসবে (ডিফল্ট 24)
 *  - as       : কোন HTML এলিমেন্ট হিসেবে রেন্ডার হবে (যেমন "div", "section", ডিফল্ট "div")
 *  - className: এক্সট্রা Tailwind ক্লাস
 *  - once     : একবারই অ্যানিমেট হবে কি না (ডিফল্ট true)
 *  - amount   : কতটা অংশ ভিজিবল হলে ট্রিগার হবে (0-1, ডিফল্ট 0.2)
 *
 * অ্যাক্সেসিবিলিটি: ব্যবহারকারী ওএস-এ "reduce motion" চালু থাকলে অ্যানিমেশন বন্ধ হয়ে
 * সরাসরি কনটেন্ট দেখানো হয় (useReducedMotion)।
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  as = "div",
  className = "",
  once = true,
  amount = 0.2,
}) {
  const prefersReduced = useReducedMotion();

  // reduce-motion হলে প্লেইন এলিমেন্ট রেন্ডার করি (কোনো ট্রানজিশন ছাড়াই)
  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  // motion proxy থেকে ডাইনামিক ট্যাগ নিই (motion.section, motion.div ইত্যাদি)
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
