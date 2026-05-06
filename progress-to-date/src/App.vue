<script setup lang="ts"></script>

<template>
  <h1>Dorothy's voortgang</h1>
  <p>
    In <span :id="$currentYear">{{ $currentYear }}</span> willen we voor
    <span :id="$currentTarget">{{ $currentTarget }}</span> weesjongeren het schoolgeld betalen.
  </p>
  <p>Per <span>student</span> is &euro;500,-/jaar nodig.</p>
  <p>Dit is de stand tot nu toe:</p>
</template>

<style scoped></style>
