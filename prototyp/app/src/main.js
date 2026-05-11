import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// ─────────────────────────────────────────────────────
// ICA Elements — Web Components
//
// Lägg till fler imports HÄR när en vy använder en ny komponent.
// Slå upp i `design-system/components.md`.
// ─────────────────────────────────────────────────────

// Strukturella
import '@ica-elements/IcaHeader.js'
import '@ica-elements/IcaDialog.js'
import '@ica-elements/IcaDrawer.js'
import '@ica-elements/IcaSegment.js'
import '@ica-elements/IcaAccordion.js'

// Listor och rader
import '@ica-elements/IcaCardRow.js'
import '@ica-elements/IcaMediaObject.js'
import '@ica-elements/IcaMeta.js'
import '@ica-elements/IcaKeyValue.js'

// Knappar
import '@ica-elements/IcaButton.js'
import '@ica-elements/IcaButtonIcon.js'

// Formulär och input (mall-vyerna använder dessa)
import '@ica-elements/IcaInput.js'
import '@ica-elements/IcaInputSearch.js'
import '@ica-elements/IcaCheckbox.js'

// Filter och sortering (mall-vyerna använder dessa)
import '@ica-elements/IcaFilter.js'
import '@ica-elements/IcaSortingDropDown.js'

// Segment och tabs
import '@ica-elements/IcaSegmentedControl.js'

// Feedback och status
import '@ica-elements/IcaPlaceholder.js'
import '@ica-elements/IcaAlertMessage.js'
import '@ica-elements/IcaApplicationIcon.js'
import '@ica-elements/IcaIconWarning.js'

// Transitions
import '@ica-elements/IcaTransitionSlide.js'

// Bottom-nav-ikoner (5 fasta tabs)
import '@ica-elements/IcaIconHome.js'
import '@ica-elements/IcaIconViewImage.js'
import '@ica-elements/IcaIconRate.js'
import '@ica-elements/IcaIconAlarm.js'
import '@ica-elements/IcaIconUser.js'

// Övriga ikoner — utöka när vyer kräver fler
import '@ica-elements/IcaIconSearch.js'
import '@ica-elements/IcaIconAngleRight.js'
import '@ica-elements/IcaIconMinus.js'

// ICA Elements CSS
import '@ica-elements/fonts.css'
import '@ica-elements/variables.css'
import '@ica-elements/typography-base.css'
import '@ica-elements/typography-text.css'

createApp(App).mount('#app')
