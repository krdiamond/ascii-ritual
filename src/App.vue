<script setup>
import { nextTick, onBeforeUnmount, ref } from 'vue'

const command = ref('')
const output = ref([])
const terminal = ref(null)
const status = ref('')
let timer

const snowball = `

            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBAL L
            SNOWBAL  L
            SNOWBAL   L
            SNOWBAL    L
            SNOWBAL     L
            SNOWBA L     L
            SNOWBA  L     L
            SNOWBA   L     L
            SNOWBA    L     L
            SNOWBA     L     L
            SNOWB A     L     L
            SNOWB  A     L     L
            SNOWB   A     L     L
            SNOWB    A     L     L
            SNOWB     A     L     L
            SNOW B     A     L     L
            SNOW  B     A     L     L
            SNOW   B     A     L     L
            SNOW    B     A     L     L
            SNOW     B     A     L     L
            SNO W     B     A     L     L
            SNO  W     B     A     L     L
            SNO   W     B     A     L     L
            SNO    W     B     A     L     L
            SNO     W     B     A     L     L
            SN O     W     B     A     L     L
            SN  O     W     B     A     L     L
            SN   O     W     B     A     L     L
            SN    O     W     B     A     L     L
            SN     O     W     B     A     L     L
            S N     O     W     B     A     L     L
            S  N     O     W     B     A     L     L
            S   N     O     W     B     A     L     L
            S    N     O     W     B     A     L     L
             S     N     O     W     B     A     L     L
              S     N     O     W     B     A     L     L
               S     N     O     W     B     A     L     L
                S     N     O     W     B     A     L     L
                 S     N     O     W     B     A     L     L
                  S     N     O     W     B     A     L     L
                   S     N     O     W     B     A     L     L
                    S     N     O     W     B     A     L     L
                     S     N     O     W     B     A     L     L
                      S     N     O     W     B     A     L     L
                      S     N     O     W     B     A     L     L
                     S     N     O     W     B     A     L     L
                    S     N     O     W     B     A     L     L
                   S     N     O     W     B     A     L     L
                  S     N     O     W     B     A     L     L
                  S     N     O     W     B     A     L     L
                 S     N     O     W     B     A     L     L
                S     N     O     W     B     A     L     L
               S     N     O     W     B     A     L     L
             S     N     O     W     B     A     L     L
            S    N     O     W     B     A     L     L
            S   N     O     W     B     A     L     L
            S  N     O     W     B     A     L     L
            S N     O     W     B     A     L     L
            SN     O     W     B     A     L     L
            SN    O     W     B     A     L     L
            SN   O     W     B     A     L     L
            SN  O     W     B     A     L     L
            SN O     W     B     A     L     L
            SNO     W     B     A     L     L
            SNO    W     B     A     L     L
            SNO   W     B     A     L     L
            SNO  W     B     A     L     L
            SNO W     B     A     L     L
            SNOW     B     A     L     L
            SNOW    B     A     L     L
            SNOW   B     A     L     L
            SNOW  B     A     L     L
            SNOW B     A     L     L
            SNOWB     A     L     L
            SNOWB    A     L     L
            SNOWB   A     L     L
            SNOWB  A     L     L
            SNOWB A     L     L
            SNOWBA     L     L
            SNOWBA    L     L
            SNOWBA   L     L
            SNOWBA  L     L
            SNOWBA L     L
            SNOWBAL     L
            SNOWBAL    L
            SNOWBAL   L
            SNOWBAL  L
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
            SNOWBALL
             SNOWBALL
                SNOWBALL
                 SNOWBALL
                  SNOWBALL
                   SNOWBALL
                    SNOWBALL
                     SNOWBALL
                      SNOWBALL
                     SNOWBALL
                    SNOWBALL
                   SNOWBALL
                  SNOWBALL
                 SNOWBALL
                SNOWBALL
               SNOWBALL
              SNOWBALL
             SNOWBALL
             SNOWBALL
             SNOWBALL
              SNOWBALL
               SNOWBALL
                SNOWBALL
                SNOWBALL
                  SNOWBALL
                   SNOWBALL
                    SNOWBALL
                     SNOWBALL
                    S NOWBALL
                   S   NOWBALL
                  S     NOWBALL
                 S       NOWBALL
                S         NOWBALL
               S           NOWBALL
              S             NOWBALL
             S                NOWBALL
            S                  NOWBALL
             S                NOWBALL
              S              NOWBALL
               S            NOWBALL
                S          NOWBALL
                 S        NOWBALL
                  S      NOWBALL
                   S    NOWBALL
                    S  NOWBALL
                      SNOWBALL
                     SNOW  BALL
                    SNOW    BALL
                   SNOW      BALL
                  SNOW        BALL
                 SNOW          BALL
                SNOW            BALL
               SNOW              BALL
              SNOW                BALL
            SNOW                  BALL
            SNOW                    BALL
             SNOW                  BALL
              SNOW                BALL
               SNOW              BALL
                 SNOW           BALL
                  SNOW         BALL
                   SNOW       BALL
                    SNOW     BALL
                     SNOW   BALL
                      SNOW BALL
                      SNOWBALL
                     SNOWBALL
                    SNOWBALL
                   SNOWBALL
                  SNOWBALL
                 SNOWBALL
                SNOWBALL
               SNOWBALL
              SNOWBALL
             SNOWBALL
            SNOWBALL
            S NOWBALL
            S  NOWBALL
            S   NOWBALL
            S    NOWBALL
            S     NOWBALL
            S     N OWBALL
            S     N  OWBALL
            S     N   OWBALL
            S     N    OWBALL
            S     N     O WBALL
            S     N     O  WBALL
            S     N     O    WBALL
            S     N     O     WBALL
            S     N     O     W BALL
            S     N     O     W  BALL
            S     N     O     W   BALL
            S     N     O     W    BALL
            S     N     O     W     B ALL
            S     N     O     W     B  ALL
            S     N     O     W     B   ALL
            S     N     O     W     B    ALL
            S     N     O     W     B     A LL
            S     N     O     W     B     A  LL
            S     N     O     W     B     A   LL
            S     N     O     W     B     A    LL
            S     N     O     W     B     A     L L
            S     N     O     W     B     A     L  L
            S     N     O     W     B     A     L   L
            S     N     O     W     B     A     L    L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L     L
            S     N     O     W     B     A     L    L
            S     N     O     W     B     A     L   L
            S     N     O     W     B     A     L  L
            S     N     O     W     B     A     LL
            S     N     O     W     B     A    LL
            S     N     O     W     B     A   LL
            S     N     O     W     B     A  LL
            S     N     O     W     B     A LL
            S     N     O     W     B     ALL
            S     N     O     W     B    ALL
            S     N     O     W     B   ALL
            S     N     O     W     B  ALL
            S     N     O     W     BALL
            S     N     O     W    BALL
            S     N     O     W   BALL
            S     N     O     W  BALL
            S     N     O     W BALL
            S     N     O     WBALL
            S     N     O    WBALL
            S     N     O   WBALL
            S     N     O   WBALL
            S     N     O  WBALL
            S     N     O WBALL
            S     N     OWBALL
            S     N    OWBALL
            S     N   OWBALL
            S     N  OWBALL
            S     N OWBALL
            S     NOWBALL
            S    NOWBALL
            S  NOWBALL
            SNOWBALL
`

const scrollToBottom = async () => {
  await nextTick()
  if (terminal.value) terminal.value.scrollTop = terminal.value.scrollHeight
}

const run = () => {
  if (command.value.trim().toLowerCase() !== 'start') return

  clearInterval(timer)
  output.value = ['> start']
  command.value = ''
  status.value = 'Snowball output started.'

  const lines = snowball.split('\n')

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    output.value.push(...lines)
    status.value = 'Snowball output complete.'
    scrollToBottom()
    return
  }

  let index = 0
  timer = window.setInterval(() => {
    output.value.push(lines[index])
    index += 1
    scrollToBottom()

    if (index === lines.length) {
      clearInterval(timer)
      status.value = 'Snowball output complete.'
    }
  }, 45)
}

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <main class="flex min-h-dvh items-center justify-center overflow-hidden bg-black p-2 text-white sm:p-4">
    <section
      ref="terminal"
      aria-label="Interactive terminal"
      class="h-[min(88dvh,42rem)] w-full max-w-5xl overflow-auto border border-white bg-black p-3 font-mono text-xs leading-relaxed sm:h-[min(82dvh,42rem)] sm:p-5 sm:text-sm"
    >
      <pre v-if="output.length" aria-hidden="true" class="m-0 min-w-max whitespace-pre">{{ output.join('\n') }}</pre>

      <form class="flex min-w-max items-center" @submit.prevent="run">
        <span aria-hidden="true">>&nbsp;</span>
        <label for="terminal-command" class="sr-only">Terminal command</label>
        <input
          id="terminal-command"
          v-model="command"
          autofocus
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          class="min-w-0 flex-1 border-0 bg-transparent p-0 font-inherit text-white caret-white outline-none"
          @submit="run"
        />
      </form>

      <p class="sr-only" aria-live="polite">{{ status }}</p>
    </section>
  </main>
</template>
