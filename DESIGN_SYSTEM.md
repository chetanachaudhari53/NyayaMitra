# 🎨 NyayaMitra Design System Guide

## रंग पैलेट

### प्राथमिक रंग
```
🟠 Saffron (Primary)      #ff6b35  - बटन, हाइलाइट, CTA
🟠 Orange (Secondary)     #f97316  - होवर स्टेट्स
🔵 Navy (Accent)          #1e40af  - टेक्स्ट एक्सेंट
🟢 Green (Success)        #16a34a  - सफलता संदेश
```

### पृष्ठभूमि
```
⬛ Dark BG (Primary)      #0a0e27  - मुख्य पृष्ठभूमि
🟫 Card BG                #141b2d  - कार्ड्स & कंटेनर्स
⬛ Overlay                #000000  - ओवरलेज़
```

### टेक्स्ट
```
⚪ Light Text             #f0f4f8  - मुख्य टेक्स्ट
🔘 Gray 400               #9ca3af  - सेकेंडरी टेक्स्ट
🔘 Gray 500               #6b7280  - कमजोर टेक्स्ट
```

---

## टाइपोग्राफी

### फॉन्ट्स
```
📝 Heading: Playfair Display (700)
📝 Body: Poppins (400, 500, 600)
```

### सेवन्स
```
h1: 48px (Desktop), 32px (Mobile)
h2: 36px
h3: 24px
p:  16px
small: 12px
```

---

## स्पेसिंग सिस्टम

```
xs:  4px   (न्यूनतम gap)
sm:  8px
md:  16px  (डिफ़ॉल्ट)
lg:  24px
xl:  32px
2xl: 48px  (सेक्शन gap)
```

---

## घटक Library

### 1️⃣ **Buttons**

```html
<!-- Primary Button -->
<button class="btn-primary">शुरू करें</button>

<!-- Secondary Button -->
<button class="btn-secondary">और जानें</button>
```

**कोड:**
```css
.btn-primary {
  background: linear-gradient(135deg, #ff6b35, #f97316);
  color: white;
  padding: 12px 32px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 53, 0.5);
}
```

---

### 2️⃣ **Cards**

```html
<div class="gradient-card p-8 rounded-2xl border border-accent-light">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>
```

**कोड:**
```css
.gradient-card {
  background: linear-gradient(135deg, #141b2d 0%, #1a2847 100%);
  border: 1px solid rgba(255, 107, 53, 0.1);
}

.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-hover:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(255, 107, 53, 0.2);
  border-color: rgba(255, 107, 53, 0.5);
}
```

---

### 3️⃣ **Grid Layouts**

```html
<!-- 3-कॉलम ग्रिड (Desktop), 1 (Mobile) -->
<div class="grid md:grid-cols-3 gap-8">
  <!-- Items -->
</div>

<!-- 2-कॉलम ग्रिड -->
<div class="grid md:grid-cols-2 gap-6">
  <!-- Items -->
</div>
```

---

### 4️⃣ **Text Styles**

```html
<!-- Gradient Text -->
<span class="text-gradient-saffron">महत्वपूर्ण शब्द</span>

<!-- Glow Text -->
<h1 class="text-glow">हेडिंग</h1>
```

**कोड:**
```css
.text-gradient-saffron {
  background: linear-gradient(135deg, #ff6b35, #f97316);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-glow {
  text-shadow: 0 0 20px rgba(255, 107, 53, 0.5);
}
```

---

### 5️⃣ **Icons**

```html
<div class="icon-box">💬</div>
```

**कोड:**
```css
.icon-box {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 107, 53, 0.2), rgba(30, 64, 175, 0.2));
  border-radius: 12px;
  font-size: 28px;
}
```

---

## एनिमेशन्स

### 1. Fade In Up
```css
animation: fadeInUp 0.6s ease-out;

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 2. Slide In Right
```css
animation: slideInRight 0.6s ease-out;

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

### 3. Pulse Glow
```css
animation: pulse-glow 2s ease-in-out infinite;

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(255, 107, 53, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(255, 107, 53, 0.6);
  }
}
```

---

## Framer Motion उदाहरण

```jsx
// Hover Animation
<motion.div
  whileHover={{ y: -8 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>

// Scroll Animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  Content
</motion.div>

// Stagger Children
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map(item => (
    <motion.div variants={itemVariants}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

---

## Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  /* 1 कॉलम */
}

/* Tablet */
@media (max-width: 768px) {
  /* 2 कॉलम */
}

/* Desktop */
@media (min-width: 1024px) {
  /* 3+ कॉलम */
}
```

---

## पेज टेम्पलेट

### सभी पेजों में शामिल:
```jsx
// 1. Sticky Header
<header className="fixed top-0 w-full z-50">
  {/* Navigation */}
</header>

// 2. Hero/Title Section
<section className="pt-32 pb-16 bg-gradient-to-b">
  {/* Main heading */}
</section>

// 3. Content Section
<section className="py-20 px-6">
  {/* Main content */}
</section>

// 4. CTA Section
<section className="py-16 gradient-saffron">
  {/* Call to action */}
</section>

// 5. Footer
<footer className="border-t border-accent-light">
  {/* Footer content */}
</footer>
```

---

## सामान्य पैटर्न्स

### Pattern 1: Feature Grid
```jsx
<div className="grid md:grid-cols-3 gap-8">
  {features.map(feature => (
    <div className="gradient-card p-8 rounded-2xl">
      <div className="icon-box">{feature.icon}</div>
      <h3>{feature.title}</h3>
      <p>{feature.desc}</p>
    </div>
  ))}
</div>
```

### Pattern 2: Testimonial Cards
```jsx
<div className="gradient-card p-6 rounded-xl">
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <span className="text-orange-400">⭐</span>
    ))}
  </div>
  <p className="text-gray-300 mb-4">"{testimonial.text}"</p>
  <p className="font-semibold text-orange-400">{testimonial.name}</p>
</div>
```

### Pattern 3: Stats Grid
```jsx
<div className="grid grid-cols-3 gap-8">
  {stats.map(stat => (
    <div className="text-center">
      <div className="text-4xl font-bold text-gradient-saffron">
        {stat.number}
      </div>
      <div className="text-sm text-gray-400">{stat.label}</div>
    </div>
  ))}
</div>
```

---

## फॉर्म स्टाइलिंग

```html
<div>
  <label class="block mb-2 text-sm font-semibold text-gray-300">
    Label
  </label>
  <input
    class="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
    placeholder="Placeholder"
  />
</div>
```

---

## Accessibility (a11y)

✅ **सभी पेज:**
- [ ] Alt text सभी images में
- [ ] ARIA labels form fields में
- [ ] Keyboard navigation सपोर्ट
- [ ] Color contrast ratio ≥ 4.5:1
- [ ] Focus states visible
- [ ] Semantic HTML

---

## Performance Tips

1. **Image Optimization**
   - SVG for icons
   - WebP for images
   - Lazy loading for below-fold

2. **CSS Optimization**
   - Tailwind purge unused styles
   - Minify production build
   - Critical CSS inline

3. **JavaScript**
   - Code splitting
   - Lazy load components
   - Debounce scroll events

---

## नए पेज बनाना

```jsx
import React from "react";
import { motion } from "framer-motion";

export default function NewPage() {
  return (
    <div className="min-h-screen gradient-indian text-white">
      {/* Header */}
      <div className="pt-32 pb-16 px-6">
        <h1 className="text-5xl font-bold">Title</h1>
      </div>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Your content */}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-accent-light">
        © 2024 NyayaMitra
      </footer>
    </div>
  );
}
```

---

## चेकलिस्ट: नए फीचर्स जोड़ते समय

- [ ] ग्रेडिएंट कार्ड use करें (gradient-card class)
- [ ] Saffron accent color use करें (#ff6b35)
- [ ] Framer Motion animations जोड़ें
- [ ] Mobile responsive बनाएं
- [ ] Dark mode compatible हो
- [ ] Hindi + English दोनों support करें
- [ ] Accessibility consider करें
- [ ] Footer जोड़ें

---

## Quick Reference

| Element | Class | Color |
|---------|-------|-------|
| Primary Button | btn-primary | #ff6b35 |
| Secondary Button | btn-secondary | rgba(255, 107, 53, 0.1) |
| Card | gradient-card | Linear gradient |
| Text Accent | text-gradient-saffron | #ff6b35 → #f97316 |
| Border | border-accent-light | rgba(255, 107, 53, 0.2) |
| Icon Box | icon-box | Gradient background |

---

**Happy Building! 🚀**

अगर कोई सवाल हो तो संपर्क करें।