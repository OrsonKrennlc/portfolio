export const pages = process.env.NEXT_PUBLIC_PAGES==='1'
export const base = pages?'/portfolio':''
export const projects = [
  ['roamline','Roamline','Travel app','Turn the places you loved on past trips into a plan for your next one.'],
  ['stillhere','Stillhere','Wearable device','A pendant that lets someone far away know you’re thinking of them, even when there’s no time to talk.'],
  ['lightly','Lightly','Wayfinding system','A route drawn in light, from the first step beside the bed to the next turn in a corridor.'],
  ['non-places','Non-Places','Interactive installation','An installation about the fleeting connections we make in spaces we pass through.'],
  ['post-injury','Post-Injury','Rehabilitation system','A physical prototype exploring attention, movement and the demands of returning to police work after injury.'],
  ['ready-set-shoot','Ready. Set. Shoot.','Photography toolkit','Three tools for moving from a phone to a camera, from finding a dial at home to adjusting exposure on location.']
].slice(0,pages?3:undefined)

