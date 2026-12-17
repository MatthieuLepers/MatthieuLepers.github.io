<template>
  <div class="quote">
    <img
      class="quote__photo"
      src="/img/Profile.png"
      alt="Matthieu vous dit"
    />
    <div class="quote__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineSlots<{
  default: () => void;
}>();
</script>

<style lang="scss">
@use '~styles/utilities' as *;

.quote {
  @include transition(all .1s ease-out);
  display: flex;
  gap: rem(16px);

  &__photo {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 2px solid color(text300);
  }

  &__content {
    background-color: color(text300);
    color: color(primary900);
    padding: rem(8px);
    position: relative;
    border-radius: 4px;
    flex: 1;
    height: fit-content;

    &::before {
      content: '';
      @include triangle-left(10px, 5px, color(text300));
      position: absolute;
      top: 12px;
      right: 100%;
    }

    p {
      @include set-font-scale('xs');
      margin: 0;

      &:not(:last-of-type) {
        margin-bottom: rem(8px);
      }
    }

    ul {
      list-style: none;
      padding: 0;
      margin: rem(8px) 0 0;

      li {
        position: relative;
        @include set-font-scale('xs');
        padding-left: rem(12px);

        &::before {
          content: '';
          @include circle(4px);
          background-color: color(primary900);
          position: absolute;
          left: 0;
          top: 6px;
        }
      }

      &+p {
        margin-top: rem(8px);
      }
    }
  }
}
</style>
