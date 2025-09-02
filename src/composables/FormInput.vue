<script setup>
import { computed, ref } from "vue";

// Props
const props = defineProps({
  modelValue: [String, Number],
  label: { type: String, default: "اسم برچسب" },
  placeholder: { type: String },
  type: { type: String, default: "text" },
  id: {
    type: String,
    // default: "input-id",
    default: () => `input-id-${Math.random().toString(36)}`,
  },
  wrapperClass: { type: String },
  labelClass: { type: String },
  inputClass: { type: String },
  isShowPassword: { type: Boolean, default: false },
  autocomplete: { type: String, default: "" },
  errorMessage: { type: String, default: "" },
  onlyNumbers: { type: Boolean, default: false },
  onlyFloat: { type: Boolean, default: false },
  onlySpecialNumber: { type: Boolean, default: false },
  onlyEnglishLetters: { type: Boolean, default: false },
  onlyUsernameSocial: { type: Boolean, default: false },
  inputLength: { type: Number, default: null },
  isDisable: { type: Boolean, default: false },
});

// Emits
const emit = defineEmits(["update:modelValue"]);

// v-model
const inputValue = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

// Show/hide password
const showPassword = ref(false);
const inputType = computed(() =>
  props.type === "password"
    ? showPassword.value
      ? "text"
      : "password"
    : props.type
);

const inputNumber = (event) => {
  let val = event.target.value;
  if (props.onlyNumbers) {
    val = val.replace(/\D/g, "");
  }
  if (props.onlyEnglishLetters) {
    val = val.replace(/[^a-zA-Z0-9]/g, "");
  }
  if (props.onlySpecialNumber) {
    val = val.replace(/[^a-z0-9\-]/g, "");
  }
  if (props.onlyUsernameSocial) {
    val = val.replace(/[^a-zA-Z0-9\_]/g, "");
  }
  if (props.onlyFloat) {
    val = val.replace(/[^0-9۰-۹.]/g, ""); // just letter en and fa and dot
    val = val.replace(/(?!^)-|(?<=\..*)\./g, ""); // just save one dot
  }
  emit("update:modelValue", val);
};
</script>

<template>
  <div :class="[props.wrapperClass]">
    <div
      :class="[
        'text-2xl mx-auto flex flex-col items-start relative ',
        props.wrapperClass,
      ]"
    >
      <label
        :class="[
          props.labelClass,
          'text-gray-400 font-medium text-xs mb-1.5 mr-0.5',
        ]"
        :id="props.id"
        :for="props.id"
      >
        {{ props.label }}
      </label>

      <input
        :maxlength="inputLength"
        :id="props.id"
        :type="inputType"
        :placeholder="props.placeholder"
        :autocomplete="props.autocomplete"
        :disabled="props.isDisable"
        v-model="inputValue"
        @input="inputNumber"
        :class="[
          props.inputClass,
          'w-full border text-base border-gray-200 rounded-[0.4rem] p-2 bg-white focus:outline-none focus:ring-blue-400 focus:border-blue-400 focus:shadow-md transition-all duration-200 placeholder:text-base disabled:bg-gray-100 disabled:cursor-not-allowed',
        ]"
      />

      <!-- Eye Icon for password toggle -->
      <div
        v-if="props.type === 'password'"
        class="absolute left-2 bottom-[10px] text-gray-400 hover:text-gray-600 transition"
        @click.stop="showPassword = !showPassword"
      >
        <span class="cursor-pointer" v-if="showPassword">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.99989 4L19.9999 20M16.4999 16.7559C15.1473 17.4845 13.6185 17.9999 11.9999 17.9999C8.46924 17.9999 5.36624 15.5478 3.5868 13.7788C3.1171 13.3119 2.88229 13.0784 2.7328 12.6201C2.62619 12.2933 2.62616 11.7066 2.7328 11.3797C2.88233 10.9215 3.11763 10.6875 3.58827 10.2197C4.48515 9.32821 5.71801 8.26359 7.17219 7.42676M19.4999 14.6335C19.8329 14.3405 20.138 14.0523 20.4117 13.7803L20.4146 13.7772C20.8832 13.3114 21.1182 13.0779 21.2674 12.6206C21.374 12.2938 21.3738 11.7068 21.2672 11.38C21.1178 10.9219 20.8827 10.6877 20.4133 10.2211C18.6338 8.45208 15.5305 6 11.9999 6C11.6624 6 11.3288 6.02241 10.9999 6.06448M13.3228 13.5C12.9702 13.8112 12.5071 14 11.9999 14C10.8953 14 9.99989 13.1046 9.99989 12C9.99989 11.4605 10.2135 10.9711 10.5608 10.6113"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
        <span v-else class="cursor-pointer">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5868 13.7788C5.36623 15.5478 8.46953 17.9999 12.0002 17.9999C15.5308 17.9999 18.6335 15.5478 20.413 13.7788C20.8823 13.3123 21.1177 13.0782 21.2671 12.6201C21.3738 12.2933 21.3738 11.7067 21.2671 11.3799C21.1177 10.9218 20.8823 10.6877 20.413 10.2211C18.6335 8.45208 15.5308 6 12.0002 6C8.46953 6 5.36623 8.45208 3.5868 10.2211C3.11714 10.688 2.88229 10.9216 2.7328 11.3799C2.62618 11.7067 2.62618 12.2933 2.7328 12.6201C2.88229 13.0784 3.11714 13.3119 3.5868 13.7788Z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M10 12C10 13.1046 10.8954 14 12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12Z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
    <span
      v-if="props.errorMessage.length !== 0"
      class="w-full text-red-500 mt-1 p-2 block rounded-[0.4rem] text-sm font-pextra-bold break-words"
      >{{ errorMessage }}</span
    >
  </div>
</template>
