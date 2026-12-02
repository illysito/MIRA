import gsap from 'gsap'

import STEPS from '../data/ACT_1_stepsArray'
import createDataStore from '../functions/dataStorage'
import { saveResponse } from '../functions/saveResponse'
const dataStore = createDataStore()

// function lerp(start, end, t) {
//   return start + (end - start) * t
// }

const UNIFORMS_TEXTURE = {
  offset: 1,
  selectedOffset: 1,
  unselectedOffset: 1,
  selectedBounds: [0, 0, 0, 0],
  scale: 1,
  amplitude: 0.28,
  frequency: 24,
  blocks: 800,
  rotation: 0.0,
  textureScale: 1.0,

  mixer1: 0.0,
  mixer2: 0.0,
  mixer3: 0.0,
  mixer4: 0.0,

  lineFactor: 0.0,
  hoverSwitchAmp: 0.0,
  hoverSwitchXDistortion: 1.0,
}

const UNIFORMS_BACKGROUND = {
  u_fMix: 1.2,
  u_iMix: 0.06,
  u_timeFactor: 0.28,
}

function isMobile() {
  return window.matchMedia('(max-width: 768px)').matches
}

function miraUI() {
  const CURSOR = document.querySelector('.custom-cursor')
  const CURRENT_STEP_TXT = document.querySelector('.effect-title')

  const maxStep = STEPS.length
  console.log(maxStep - 1)
  let defaultAmplitude = 0.28
  let currentStepIndex = 0
  let isTransitioning = true
  // hold & click gates
  let holdTimeDue = false
  let isHoldEnabled = false
  let isClickEnabled = false
  // actions been DONE gates
  let isBackgroundStabilized = false
  // press & hold
  let infoDisplayTween = null

  // FUNCTIONS

  function fadeSystemIn() {
    gsap.to(UNIFORMS_TEXTURE, {
      delay: STEPS[0].voidDelay,
      offset: 0, // means fade in
      selectedOffset: 0,
      unselectedOffset: 0,
      duration: STEPS[0].fadeInDuration,
      ease: STEPS[0].easeIn,
      onComplete: () => {
        isTransitioning = false
        isHoldEnabled = true
      },
    })
    if (STEPS[0].needsLine) {
      fadeLineIn(STEPS[0])
    }
  }
  fadeSystemIn()

  // On first interaction!
  function stabilizeBackground() {
    if (!isBackgroundStabilized) {
      gsap.to(UNIFORMS_BACKGROUND, {
        u_fMix: 0.88,
        u_iMix: 0.12,
        u_timeFactor: 0.1,
        duration: 2,
        ease: 'linear',
      })
      isBackgroundStabilized = true
    }
  }

  // function shutDownField() {
  //   gsap.to(UNIFORMS_BACKGROUND, {
  //     u_fMix: 0.0,
  //     u_iMix: 0.0,
  //     u_timeFactor: 0.0,
  //     duration: 8,
  //     ease: 'power1.inOut',
  //   })
  // }

  function fadeCursorOut() {
    gsap.to(CURSOR, {
      opacity: 0,
      duration: 1.2,
      ease: 'power1.inOut',
    })
  }

  function fadeCursorIn() {
    gsap.to(CURSOR, {
      opacity: 0.8,
      duration: 1.2,
      ease: 'power1.inOut',
    })
  }

  function fadeLineIn(toStep) {
    const DURATION = toStep.lineDuration
    const LINE_OPACITY = toStep.lineOpacity
    const EASE_IN = toStep.easeIn
    console.log(DURATION, EASE_IN)
    infoDisplayTween = gsap.to(UNIFORMS_TEXTURE, {
      delay: 11.2,
      lineFactor: LINE_OPACITY, // means fade in
      duration: DURATION,
      ease: EASE_IN,
    })
  }

  async function fadeLineOut(fromStep) {
    const DURATION = fromStep.lineDuration
    const EASE_IN = fromStep.easeIn
    console.log(DURATION, EASE_IN)
    return new Promise((resolve) => {
      gsap.to(UNIFORMS_TEXTURE, {
        delay: 0,
        lineFactor: 0, // means fade in
        duration: DURATION / 1.5,
        ease: EASE_IN,
        onComplete: () => {
          resolve()
        },
      })
    })
  }

  async function fadeShaderIn(toStep) {
    const DURATION = toStep.fadeInDuration
    const VOID_DELAY = toStep.voidDelay
    const EASE_IN = toStep.easeIn

    return new Promise((resolve) => {
      gsap.to(UNIFORMS_TEXTURE, {
        delay: VOID_DELAY,
        offset: 0, // means fade in
        selectedOffset: 0,
        unselectedOffset: 0,
        scale: 1.0,
        duration: DURATION,
        ease: EASE_IN,
        onComplete: () => {
          resolve()
        },
      })
    })
  }

  async function fadeShaderOut(fromStep, isLastMenu) {
    const DURATION = fromStep.fadeOutDuration
    const EASE_OUT = fromStep.easeOut

    return new Promise((resolve) => {
      if (!isLastMenu) {
        gsap.to(UNIFORMS_TEXTURE, {
          // offset: 1, // means fade out
          selectedOffset: 1,
          unselectedOffset: 1,
          scale: 1.01,
          duration: DURATION,
          ease: EASE_OUT,
          onComplete: () => {
            // restore amplitude
            gsap.set(UNIFORMS_TEXTURE, {
              amplitude: defaultAmplitude,
            })
            resolve()
          },
        })
      } else {
        gsap.to(UNIFORMS_TEXTURE, {
          // offset: 1, // means fade out
          unselectedOffset: 1,
          // scale: 1.01,
          duration: DURATION,
          ease: EASE_OUT,
        })
        gsap.to(UNIFORMS_TEXTURE, {
          // offset: 1, // means fade out
          selectedOffset: 1,
          delay: 4.4,
          // scale: 1.01,
          duration: DURATION,
          ease: EASE_OUT,
          onComplete: () => {
            // restore amplitude
            gsap.set(UNIFORMS_TEXTURE, {
              amplitude: defaultAmplitude,
            })
            resolve()
          },
        })
      }
    })
  }

  function bridgeAnimation(toStep) {
    const DURATION = toStep.fadeDuration
    const VOID_DELAY = toStep.voidDelay
    const HOLD_DELAY = toStep.holdDelay
    // const STAGGER_IN = toStep.staggerIn
    // const STAGGER_OUT = toStep.staggerOut
    const EASE_IN = toStep.easeIn
    const EASE_OUT = toStep.easeOut

    return new Promise((resolve) => {
      // const linesArray = [...container.querySelectorAll('h2')]

      const tl = gsap.timeline({
        onComplete: () => {
          fadeCursorIn()
          console.log('out of bridge')
          resolve()
        },
      })

      fadeCursorOut()

      tl.to(UNIFORMS_TEXTURE, {
        delay: VOID_DELAY,
        offset: 0, // means fade in
        selectedOffset: 0,
        unselectedOffset: 0,
        scale: 1.0,
        duration: DURATION,
        ease: EASE_IN,
      })
      tl.to(UNIFORMS_TEXTURE, {
        delay: HOLD_DELAY,
        offset: 1.0,
        selectedOffset: 1.0,
        unselectedOffset: 1.0,
        scale: 1.0,
        duration: DURATION,
        ease: EASE_OUT,
      })
    })
  }

  const areas_FirstMenu = [
    {
      name: 'core',
      index: 0,
      limits: { fromX: 45.23, toX: 54.9, fromY: 31.09, toY: 34.19 },
    },
    {
      name: 'seed',
      index: 1,
      limits: { fromX: 45.23, toX: 54.9, fromY: 39.23, toY: 42.33 },
    },
    {
      name: 'organism',
      index: 2,
      limits: { fromX: 41.08, toX: 58.94, fromY: 47.0, toY: 50.27 },
    },
  ]
  const viewedMenus_First = [false, false, false]
  const areas_SecondMenu = [
    {
      name: 'habitat',
      index: 0,
      limits: { fromX: 43.65, toX: 56.64, fromY: 31.09, toY: 34.19 },
    },
    {
      name: 'adaptation',
      index: 1,
      limits: { fromX: 38, toX: 61, fromY: 39.23, toY: 42.33 },
    },
    {
      name: 'stratosphere',
      index: 2,
      limits: { fromX: 37.98, toX: 62.02, fromY: 47.0, toY: 50.27 },
    },
  ]
  const viewedMenus_Second = [false, false, false]
  const areas_ThirdMenu = [
    {
      name: 'artist',
      index: 0,
      limits: { fromX: 45.0, toX: 54.76, fromY: 38.41, toY: 41.11 },
    },
    {
      name: 'participant',
      index: 1,
      limits: { fromX: 39.73, toX: 60.35, fromY: 47.98, toY: 50.71 },
    },
    {
      name: 'business',
      index: 2,
      limits: { fromX: 42.16, toX: 58.3, fromY: 57.44, toY: 60.17 },
    },
    {
      name: 'researcher',
      index: 2,
      limits: { fromX: 39.73, toX: 60.35, fromY: 67.18, toY: 69.91 },
    },
    {
      name: 'observer',
      index: 2,
      limits: { fromX: 42.16, toX: 58.3, fromY: 77.0, toY: 79.66 },
    },
  ]
  const areas_FourthMenu = [
    {
      name: 't u r n',
      index: 0,
      limits: { fromX: 45.23, toX: 54.9, fromY: 48.03, toY: 51.72 },
    },
  ]
  const areas_FifthMenu = [
    {
      name: 'iphone',
      index: 0,
      limits: { fromX: 43.65, toX: 56.64, fromY: 44.68, toY: 47.78 },
    },
    {
      name: 'android',
      index: 0,
      limits: { fromX: 43.65, toX: 56.64, fromY: 52.54, toY: 54.89 },
    },
  ]
  const canvasWidth = 600
  const canvasHeight = 600

  let canvasLeftEdge = 0
  let canvasTopEdge = 0
  function calculateEdgesForAreas() {
    canvasLeftEdge = window.innerWidth / 2 - canvasWidth / 2
    canvasTopEdge = window.innerHeight / 2 - canvasHeight / 2
  }
  calculateEdgesForAreas()
  window.addEventListener('resize', calculateEdgesForAreas)

  function evaluateMenuAreas_FirstMenu(areas, mouseX, mouseY) {
    let step = null
    // CORE
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[0].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[0].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[0].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[0].limits.toY) / 100
      ) {
        console.log('CLICKED: CORE!')
        viewedMenus_First[0] = true
        step = 3
      }
    }
    // SEED
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[1].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[1].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[1].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[1].limits.toY) / 100
      ) {
        console.log('CLICKED: SEED!')
        viewedMenus_First[1] = true
        step = 8
      }
    }
    // ORGANISM
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[2].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[2].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[2].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[2].limits.toY) / 100
      ) {
        console.log('CLICKED: ORGANISM!')
        viewedMenus_First[2] = true
        step = 17
      }
    }
    return step
  }

  function evaluateMenuAreas_SecondMenu(areas, mouseX, mouseY) {
    let step = null
    // HABITAT
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[0].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[0].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[0].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[0].limits.toY) / 100
      ) {
        console.log('CLICKED: HABITAT!')
        viewedMenus_Second[0] = true
        step = 22
      }
    }
    // COMMUNICATION
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[1].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[1].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[1].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[1].limits.toY) / 100
      ) {
        console.log('CLICKED: ADAPTATION!')
        viewedMenus_Second[1] = true
        step = 28
      }
    }
    // STRATOSPHERE
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[2].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[2].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[2].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[2].limits.toY) / 100
      ) {
        console.log('CLICKED: STRATOSPHERE!')
        viewedMenus_Second[2] = true
        step = 34
      }
    }
    return step
  }

  function evaluateMenuAreas_ThirdMenu(areas, mouseX, mouseY) {
    let step = null
    let bounds = null

    // Pulled in
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[0].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[0].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[0].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[0].limits.toY) / 100
      ) {
        console.log('CLICKED: Artist!')
        dataStore.setAlignment('Pulled in')
        bounds = [
          0,
          1 - areas[0].limits.toY / 100 - 0.01,
          1,
          1 - areas[0].limits.fromY / 100 + 0.01,
        ]
        step = 41
      }
    }
    // Observing
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[1].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[1].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[1].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[1].limits.toY) / 100
      ) {
        bounds = [
          0,
          1 - areas[1].limits.toY / 100 - 0.01,
          1,
          1 - areas[1].limits.fromY / 100 + 0.01,
        ]
        console.log('CLICKED: Participant!')
        dataStore.setAlignment('Observing')
        step = 41
      }
    }
    // Unresolved
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[2].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[2].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[2].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[2].limits.toY) / 100
      ) {
        bounds = [
          0,
          1 - areas[2].limits.toY / 100 - 0.01,
          1,
          1 - areas[2].limits.fromY / 100 + 0.01,
        ]
        console.log('CLICKED: Business!')
        dataStore.setAlignment('Unresolved')
        step = 41
      }
    }
    // Keeping distance
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[3].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[3].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[3].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[3].limits.toY) / 100
      ) {
        bounds = [
          0,
          1 - areas[3].limits.toY / 100 - 0.01,
          1,
          1 - areas[3].limits.fromY / 100 + 0.01,
        ]
        console.log('CLICKED: Researcher!')
        dataStore.setAlignment('Keeping distance')
        step = 41
      }
    }
    // Outside
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[4].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[4].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[4].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[4].limits.toY) / 100
      ) {
        bounds = [
          0,
          1 - areas[4].limits.toY / 100 - 0.01,
          1,
          1 - areas[4].limits.fromY / 100 + 0.01,
        ]
        console.log('CLICKED: Observer!')
        step = 41
      }
    }
    UNIFORMS_TEXTURE.selectedBounds = bounds
    console.log(UNIFORMS_TEXTURE.selectedBounds)
    return step
  }

  function evaluateMenuAreas_FourthMenu(areas, mouseX, mouseY) {
    let step = null
    // QR Selection
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[0].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[0].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[0].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[0].limits.toY) / 100
      ) {
        console.log('CLICKED: t u r n !')
        if (!isMobile()) {
          step = 43
        } else {
          window.open(
            'https://apps.apple.com/au/app/enter-t-u-r-n/id6820033553',
            '_blank'
          )
          step = maxStep - 1
        }
      }
    }
    return step
  }

  function evaluateMenuAreas_FifthMenu(areas, mouseX, mouseY) {
    let step = null
    // Iphone
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[0].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[0].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[0].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[0].limits.toY) / 100
      ) {
        console.log('CLICKED: iPhone!')
        step = 54
      }
    }
    // Android
    if (
      mouseX > canvasLeftEdge + (canvasWidth * areas[1].limits.fromX) / 100 &&
      mouseX < canvasLeftEdge + (canvasWidth * areas[1].limits.toX) / 100
    ) {
      if (
        mouseY > canvasTopEdge + (canvasHeight * areas[1].limits.fromY) / 100 &&
        mouseY < canvasTopEdge + (canvasHeight * areas[1].limits.toY) / 100
      ) {
        console.log('CLICKED: Android!')
        step = 55
      }
    }
    return step
  }

  // MAIN BRAIN

  async function exit(fromStep) {
    if (fromStep.needsLine && !fromStep.shouldRetainLine) {
      await fadeLineOut(fromStep)
    }

    if (fromStep.type === 'normal') {
      await fadeShaderOut(fromStep)
    }

    if (fromStep.type === 'menu') {
      if (fromStep.currentTexture === 'menu_3') {
        await fadeShaderOut(fromStep, true)
      } else {
        await fadeShaderOut(fromStep, false)
      }

      gsap.to(UNIFORMS_TEXTURE, {
        delay: 0,
        hoverSwitchAmp: 1.0, // QUIT HOVER EFFECT
        duration: 0.2,
        ease: 'none',
      })
    }
  }

  async function enter(toStep) {
    console.log(toStep)
    window.dispatchEvent(
      new CustomEvent('swapTexture', {
        detail: {
          stepIndex: currentStepIndex,
          step: STEPS[currentStepIndex],
          needsToGoDown: toStep.needsToGoDown,
        },
      })
    )

    if (toStep.needsLine) {
      fadeLineIn(toStep)
    }

    if (toStep.type === 'normal') {
      if (toStep.needsExplicitHover) {
        gsap.to(UNIFORMS_TEXTURE, {
          delay: 0,
          hoverSwitchAmp: 0.0, // ACTIVATE HOVER EFFECT
          duration: 0.2,
          ease: 'none',
        })
      } else {
        gsap.to(UNIFORMS_TEXTURE, {
          delay: 0,
          hoverSwitchAmp: 1.0, // ACTIVATE HOVER EFFECT
          duration: 0.2,
          ease: 'none',
        })
      }
      await fadeShaderIn(toStep)
      if (!toStep.isClickLocked) {
        isClickEnabled = true
      }
      console.log('click is on')
    }

    if (toStep.type === 'bridge') {
      isClickEnabled = false
      await bridgeAnimation(toStep)
      isTransitioning = false
      goToStep(currentStepIndex + 1)
      // if (!toStep.isClickLocked) {
      //   isClickEnabled = true
      // }
      // console.log('click is on')
    }

    if (toStep.type === 'menu') {
      gsap.to(UNIFORMS_TEXTURE, {
        delay: 0,
        hoverSwitchAmp: 0.0, // ACTIVATE HOVER EFFECT
        duration: 0.2,
        ease: 'none',
      })
      await fadeShaderIn(toStep)
      if (!toStep.isClickLocked) {
        isClickEnabled = true
      }
      console.log('click is on')
    }
  }

  async function goToStep(nextStepIndex) {
    if (isTransitioning) return
    isTransitioning = true

    gsap.to(UNIFORMS_TEXTURE, {
      hoverSwitchXDistortion: 0.35,
    })

    if (nextStepIndex >= maxStep) {
      return
    }

    let toStep = STEPS[nextStepIndex]
    let fromStep = STEPS[currentStepIndex] // to check if needs fade in

    await exit(fromStep) // Exit from current step

    //#region CONDITIONAL MENU's AND LAST DOC's
    if (fromStep.isLastDocument && fromStep.returnsToMenu === 1) {
      // IS ONE OF THE LAST DOCS OF BATCH 1
      let allTrue = true
      viewedMenus_First.forEach((menu) => {
        if (!menu) {
          allTrue = false
        }
      })
      if (allTrue) {
        nextStepIndex = 21 // STAGE 3 INITIAL BRIDGE
      } else {
        nextStepIndex = 2 // STAGE 2 MENU
      }

      toStep = STEPS[nextStepIndex]
      console.log('allTrue: ', allTrue)
      console.log('should move to step: ', nextStepIndex, toStep)
    }

    if (fromStep.isLastDocument && fromStep.returnsToMenu === 2) {
      // IS ONE OF THE LAST DOCS OF BATCH 1
      let allTrue = true
      viewedMenus_Second.forEach((menu) => {
        if (!menu) {
          allTrue = false
        }
      })
      if (allTrue) {
        nextStepIndex = 39 // STAGE 4 INITIAL BRIDGE
      } else {
        nextStepIndex = 21 // STAGE 3 MENU
      }
      toStep = STEPS[nextStepIndex]
    }
    //#endregion

    // to jump from android qr to final void
    // if (fromStep.id == 'step-54') {
    //   nextStepIndex = 56
    //   toStep = STEPS[nextStepIndex]
    // }

    currentStepIndex = nextStepIndex // update current step to track where we at (NORMALLY MOVE 1 FORWARD)

    CURRENT_STEP_TXT.textContent = 'Current step: ' + currentStepIndex

    if (toStep.displaysReflectionInput) {
      window.dispatchEvent(new CustomEvent('activateReflectionInput'))
    }

    if (toStep.displaysEmailInput) {
      window.dispatchEvent(new CustomEvent('activateEmailInput'))
    }

    await enter(toStep) // Move into new currentStep

    if (currentStepIndex == 1) {
      stabilizeBackground()
    }

    isTransitioning = false
  }

  // function sendData(){

  // }

  // CLICK

  window.addEventListener('click', (e) => {
    const mouseX = e.clientX
    const mouseY = e.clientY
    // AREAS MENUS FLOW
    const currentStep = STEPS[currentStepIndex]

    if (currentStep.isClickLocked) {
      isClickEnabled = false
    }

    console.log('click is enabled: ', isClickEnabled)
    let destinationFromMenu = null

    // MENU FLOW
    if (currentStep.type === 'menu') {
      switch (currentStep.currentTexture) {
        case 'menu_1':
          destinationFromMenu = evaluateMenuAreas_FirstMenu(
            areas_FirstMenu,
            mouseX,
            mouseY
          )
          break

        case 'menu_2':
          destinationFromMenu = evaluateMenuAreas_SecondMenu(
            areas_SecondMenu,
            mouseX,
            mouseY
          )
          break

        case 'menu_3':
          destinationFromMenu = evaluateMenuAreas_ThirdMenu(
            areas_ThirdMenu,
            mouseX,
            mouseY
          )
          break

        case 'menu_turn':
          destinationFromMenu = evaluateMenuAreas_FourthMenu(
            areas_FourthMenu,
            mouseX,
            mouseY
          )
          break

        case 'menu_qrs':
          destinationFromMenu = evaluateMenuAreas_FifthMenu(
            areas_FifthMenu,
            mouseX,
            mouseY
          )
          break
      }

      if (isClickEnabled && destinationFromMenu) {
        goToStep(destinationFromMenu) // move forward one step
      }
    } else {
      // NORMAL FLOW
      if (isClickEnabled) {
        goToStep(currentStepIndex + 1) // move forward one step
      } else {
        console.log('click is off')
      }
      isClickEnabled = false
      console.log('click is off')
    }
  })

  // HOLD

  let holdTween
  let releaseTween
  let lineTween
  let lineDelay
  let holdDuration = 3.3

  window.addEventListener('pointerdown', () => {
    if (!isHoldEnabled) return

    holdTimeDue = false
    releaseTween?.kill()
    lineTween?.kill()
    lineDelay?.kill()

    // Fade line only after holding for 2 seconds
    lineDelay = gsap.delayedCall(2, () => {
      infoDisplayTween?.kill()
      lineTween = gsap.to(UNIFORMS_TEXTURE, {
        lineFactor: 0.0,
        duration: 0.8,
      })
    })

    holdTween = gsap.to(UNIFORMS_TEXTURE, {
      offset: 0.32,
      selectedOffset: 0.32,
      unselectedOffset: 0.32,
      amplitude: 0.8,
      rotation: Math.PI * 1.1,
      duration: holdDuration,
      scale: 0.98,
      ease: 'linear',

      onComplete: () => {
        gsap.to(UNIFORMS_TEXTURE, {
          rotation: Math.PI * 2.2,
          duration: holdDuration,
          scale: 0.96,
          ease: 'linear',
        })

        holdTimeDue = true
        isHoldEnabled = false
        goToStep(currentStepIndex + 1)
      },
    })
  })

  window.addEventListener('pointerup', () => {
    lineDelay?.kill()
  })

  window.addEventListener('pointerup', () => {
    if (!holdTween) return

    if (!holdTimeDue) {
      // stop the hold wherever it currently is
      holdTween.kill()

      // smoothly go back from the current values
      releaseTween = gsap.to(UNIFORMS_TEXTURE, {
        offset: 0,
        selectedOffset: 0,
        unselectedOffset: 0,
        amplitude: defaultAmplitude,
        rotation: 0,
        duration: 2.8,
        scale: 1,
        ease: 'power2.out',
      })
    }

    holdTween = null
  })

  // CURSOR

  // const side = 28 / 2
  // let currentX = 0
  // let currentY = 0
  // let targetX = 0
  // let targetY = 0
  // let lerpFactor = 0.4
  // function animateCursor() {
  //   currentX = lerp(currentX, targetX, lerpFactor)
  //   currentY = lerp(currentY, targetY, lerpFactor)
  //   CURSOR.style.transform = `translate3d(${currentX - side}px, ${
  //     currentY - side
  //   }px, 0)`
  //   requestAnimationFrame(animateCursor)
  // }
  // animateCursor()

  // window.addEventListener('mousemove', (e) => {
  //   targetX = e.clientX
  //   targetY = e.clientY
  // })

  // FROM CONSOLE

  function go(x) {
    goToStep(x)
  }

  // INPUT BUTTONS
  const emailInput = document.querySelector('#email-input')

  let emailInputValue
  emailInput.addEventListener('input', (e) => {
    const value = e.target.value
    emailInputValue = value
    console.log(emailInputValue)
  })

  const lastIndex = STEPS.length - 1
  const antiLastIndex = lastIndex - 1
  const antiAntiLastIndex = antiLastIndex - 1
  window.addEventListener('keydown', async (e) => {
    if (currentStepIndex !== antiAntiLastIndex) return

    if (e.key === 'Enter') {
      // DATE AND TIME
      const now = new Date()

      const date = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })

      const time = now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      })

      // Write Data
      dataStore.setEmail(emailInputValue)
      dataStore.setDateAndTime(date, time)

      // SHOW ON CONSOLE
      const userData = dataStore.getData()
      console.log(userData)

      // Send final Data to SUPABASE
      try {
        await saveResponse(userData)
        console.log('Finished and saved')
      } catch (error) {
        console.error('Submission failed:', error.message)
      }

      window.dispatchEvent(new CustomEvent('deactivateEmailInput'))
      goToStep(antiLastIndex) // LAST AND REST
    }
  })

  window.go = go
}

export default miraUI
export { UNIFORMS_TEXTURE, UNIFORMS_BACKGROUND }
