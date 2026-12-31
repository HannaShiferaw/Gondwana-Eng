// ---------------------------------------------------------------------------
// CENTRAL PROJECTS DATA — FROM THE COMPANY PROFILE ONLY
// ---------------------------------------------------------------------------
// Only assignments listed in the 21-page company profile PDF supplied by
// the company are shown. Contract values are not published. Photographs are Gondwana
// Engineering field, laboratory and workshop photographs from the company
// profile; a photograph is not claimed to show the named project unless
// its alt text says so.
// ---------------------------------------------------------------------------

import terrain from '../assets/terrain-evaluation.jpg'
import bridgeFoundation from '../assets/bridge-foundation-investigation.jpg'
import slopeStability from '../assets/slope-stability.jpg'
import trailerRig from '../assets/trailer-drilling-rig.jpg'


export const projectCategories = [
  'All projects',
  'Road design and supervision',
  'Railway design and supervision'
]

export const projects = [
  {
    id: 'addis-gravel-access-roads',
    title: 'Construction Supervision of Gravel Access Roads in Addis Ababa',
    category: 'Road design and supervision',
    period: 'From December 2022',
    client: 'Addis Ababa City Roads Authority',
    location: 'Different parts of Addis Ababa',
    description: 'Consultancy service for the construction supervision of gravel access roads in different parts of Addis Ababa, as lead consultant.',
    scope: ['Construction supervision', 'Lead consultant'],
    image: terrain,
    imageAlt: 'Gondwana Engineering terrain evaluation in the field'
  },
  {
    id: 'bahir-dar-tis-esat',
    title: 'Bahir Dar Tis-Esat Design and Build Road Project',
    category: 'Road design and supervision',
    period: 'From December 2022',
    client: 'Ethiopian Roads Administration',
    location: 'Bahir Dar – Tis-Esat, 21.2 km',
    description: 'Consultancy service for the construction supervision of the 21.2 km Bahir Dar Tis-Esat design and build road project.',
    scope: ['Construction supervision'],
    image: slopeStability,
    imageAlt: 'Gondwana Engineering team during slope stability investigation'
  },
  {
    id: 'ayertena-alemgena',
    title: 'Ayertena – Welete Square – Alemgena Roundabout Asphalt Road',
    category: 'Road design and supervision',
    period: 'From August 2022',
    client: 'Addis Ababa City Roads Authority',
    location: 'Addis Ababa, 5.67 km',
    description: 'Consultancy service for the construction supervision of the 5.67 km Ayertena–Welete Square–Alemgena Roundabout asphalt road project, as lead consultant.',
    scope: ['Construction supervision', 'Lead consultant'],
    image: terrain,
    imageAlt: 'Gondwana Engineering terrain evaluation in the field'
  },
  {
    id: 'sodo-bilate',
    title: 'Sodo Junction (Dimtu) – Bilate Road Project',
    category: 'Road design and supervision',
    period: 'From July 2022',
    client: 'Ethiopian Roads Administration',
    location: 'Sodo Junction – Bilate, 70 km',
    description: 'Consultancy service for the construction supervision of the 70 km Sodo Junction (Dimtu)–Bilate road project, as lead consultant.',
    scope: ['Construction supervision', 'Lead consultant'],
    image: bridgeFoundation,
    imageAlt: 'Bridge foundation investigation through trenching by Gondwana Engineering'
  },
  {
    id: 'addis-chancho-gohatsion',
    title: 'Addis Ababa – Chancho – Gohatsion Road Overlay, Contract 3',
    category: 'Road design and supervision',
    period: 'From July 2021',
    client: 'Ethiopian Roads Administration',
    location: 'Fiche – Gohatsion, 74 km',
    description: 'Consultancy service for the construction supervision of the Addis Ababa–Chancho–Gohatsion road overlay project, Contract 3: Fiche–Gohatsion, as lead consultant.',
    scope: ['Construction supervision', 'Lead consultant'],
    image: terrain,
    imageAlt: 'Gondwana Engineering terrain evaluation in the field'
  },
  {
    id: 'package-42-access-roads',
    title: 'Package 42, Lot 2 Access Roads Design and Supervision',
    category: 'Road design and supervision',
    period: 'January 2021 to June 2023',
    client: 'Addis Ababa City Roads Authority',
    location: 'Addis Ababa, 113 km',
    description: 'Consultancy services for Package 42, Lot 2: detail engineering design and supervision for different access road projects, as lead consultant.',
    scope: ['Detail engineering design', 'Construction supervision', 'Lead consultant'],
    image: slopeStability,
    imageAlt: 'Gondwana Engineering team during slope stability investigation'
  },
  {
    id: 'adigala-dewele-railway',
    title: 'Adigala – Dewele Railway Project',
    category: 'Railway design and supervision',
    period: 'September 2010 to 2012',
    client: 'Ethiopian Railways Corporation',
    location: 'Adigala – Dewele, 100 km',
    description: 'Detailed engineering design, tender document preparation and construction supervision of the 100 km Adigala–Dewele railway project.',
    scope: ['Detailed engineering design', 'Tender document preparation', 'Construction supervision'],
    image: trailerRig,
    imageAlt: 'Gondwana Engineering trailer-mounted drilling rig at work'
  }
]
