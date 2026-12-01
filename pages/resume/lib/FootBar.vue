<template>
  <!-- full-width bottom bar, hidden in print (plain flex: .row-spread would out-rank print:hidden) -->
  <!-- middle tracks the card: same side padding as <main>, same max width. left + right split what's left -->
  <footer class="flex min-h-14 w-full items-stretch px-2 sm:px-4 print:hidden">
    <!-- each slot is full bar height and centers its content vertically. min-w-0: on narrow screens the sides collapse and their content overlaps the middle's edge. z-10 keeps it on top of the middle, so it stays clickable -->
    <div class="row-left relative z-10 min-w-0 flex-1"><slot name="left" /></div>
    <div class="row-center w-full max-w-(--size-full)"><slot name="middle" /></div>
    <div class="row-right relative z-10 min-w-0 flex-1"><slot name="right" /></div>
  </footer>
</template>
