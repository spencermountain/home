<template>
  <!-- shared content card (resume, citations): rounded, raised, padded. no print or paper logic - a page adds that itself.
       padding can be set from outside with --pad-y / --pad-x -->
  <article class="card col-left box-border w-full grow rounded-xl bg-foreground px-[var(--pad-x,1.5rem)] py-[var(--pad-y,1.25rem)] shadow-[1px_1px_5px_rgba(0,0,0,0.1)]">
    <slot />
  </article>
</template>
