<template>
  <div class="item">
    <i>
      <slot name="icon"></slot>
    </i>
    <div class="details">
      <h3>
        <slot name="heading"></slot>
      </h3>
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="sass">
@use '@/assets/variables' as *

$icon-size: 50px
$icon-offset: calc($icon-size / 2)

.item
  margin-top: 2rem
  display: flex
  position: relative

  @include desktop
    margin-top: 0
    padding: 0.4rem 0 1rem calc(var(--section-gap) / 2)

    &:before,
    &:after
      content: ' '
      border-left: 1px solid var(--color-border)
      position: absolute
      left: 0
      height: calc(50% - $icon-offset)

    &:before
      bottom: calc(50% + $icon-offset)

    &:after
      top: calc(50% + $icon-offset)

    &:first-of-type:before,
    &:last-of-type:after
      display: none

.details
  flex: 1
  margin-left: 1rem

i
  display: flex
  place-items: center
  place-content: center
  width: 32px
  height: 32px

  color: var(--color-text)

  @include desktop
    top: calc(50% - $icon-offset)
    left: -26px
    position: absolute
    border: 1px solid var(--color-border)
    background: var(--color-background)
    border-radius: 8px
    width: $icon-size
    height: $icon-size

h3
  font-size: 1.2rem
  font-weight: 500
  margin-bottom: 0.4rem
  color: var(--color-heading)
</style>
