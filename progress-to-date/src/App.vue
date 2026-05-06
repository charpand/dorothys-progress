<template>
  <div class="app-container">
    <div class="content">
      <p>
        In <span class="highlight-year">{{ $currentYear }}</span> willen wij voor
        <span class="highlight-students">{{ $currentTarget }}</span> weesjongeren het schoolgeld betalen.
      </p>
      <p>Per <span>student</span> is &euro;500,-/jaar nodig.</p>
      <p>Dit is de stand tot nu toe:</p>
    </div>

    <div class="thermometer-wrapper">
      <thermometer
        :values="thermometerValues"
        :max="thermometerMax"
        format="€"
        size="normal"
        :height="thermometerHeight"
        theme="light"
        :steps="stepsForScale"
        :costPerStudent="costPerStudent"
      />
    </div>
  </div>
</template>

<script src="./App.js"></script>
<style src="./App.css"></style>
