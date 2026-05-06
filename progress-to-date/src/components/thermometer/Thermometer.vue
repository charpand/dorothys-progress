<template>
  <div class="thermometer-wrapper">
    <div :style="{ height: `${height}px` }" :class="`thermometer thermometer--${size} thermometer--theme-${theme}`">
      <!-- Draw-a (outer tube) -->
      <div class="thermometer__draw-a"></div>

      <!-- Meter (background tube) -->
      <div class="thermometer__meter">
        <!-- Statistics (scale markings) -->
        <ul class="thermometer__statistics">
          <li v-for="(step, i) in intervals" :key="`interval-${i}`" :style="{ bottom: `calc(${step.percent}% - 1px)` }">
            {{ step.label }}
          </li>
        </ul>

        <!-- Stacked mercury levels -->
        <div
          v-for="(level, index) in stackedLevels"
          :key="`level-${index}`"
          class="thermometer__mercury"
          :style="{ height: `${level.height}%`, bottom: `${level.bottom}%` }"
          @mouseenter="hoveredIndex = index"
          @mouseleave="hoveredIndex = -1"
        >
          <!-- Mercury color fill -->
          <div class="thermometer__mask" :style="{ backgroundColor: level.color }">
            <div
              :class="`thermometer__bg-color${reverseGradient ? 'Reverse' : ''}`"
              :style="{ backgroundColor: level.color }"
            ></div>
          </div>

          <!-- Tooltip always visible -->
          <div class="thermometer__tooltip">{{ level.label }} — €{{ level.cumulativeValue }}</div>

          <!-- Value display (top of current level) -->
          <div v-if="index === stackedLevels.length - 1" class="thermometer__percent-current">
            <div>€{{ formatCurrency(totalValue) }}</div>
            <div>{{ totalStudents }} student(en)</div>
          </div>
        </div>
      </div>

      <!-- Draw-b (bulb at bottom) -->
      <div :class="`thermometer__draw-${reverseGradient ? 'bReverse' : 'b'}`"></div>
    </div>
  </div>
</template>

<script src="./Thermometer.js"></script>
<style src="./Thermometer.css"></style>
