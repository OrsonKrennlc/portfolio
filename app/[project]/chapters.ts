type Chapter = [number,string,string,string,string?]
export const chapters:Record<string,Chapter[]> = {
  roamline:[
    [2,'Background & decision roadmap','What makes a stop worth the trip?','A market, a café or a craft workshop can shape a trip as much as a famous landmark. I compared examples of local travel across eight destinations and looked at tourism satisfaction indicators. Two questions shaped the planner. Which stops reflect a traveler’s interests? How many will fit in a day?'],
    [3,'Research & questionnaire','One day, scattered across several apps.','A café saved on a map, a ticket in an inbox and a hotel address in a booking app all shape the same afternoon. In my survey, 56.4% of respondents identified scattered information as the main difficulty when gathering trip details. I put bookings and places on one timeline so travelers could judge a detour against the next departure.'],
    [4,'Personas & journey map','Who needs a starting point?','Alex wants to rearrange a day as he travels. Bella wants to know which decision comes first. Mapping the same trip from both perspectives helped separate the need for a guided first draft from the need to make changes later.'],
    [5,'Design strategy & site map','Start with a photo.','Travelers can rate places from past visits, pick sample images or skip the step. Several ratings help distinguish a recurring interest from one memorable stop. A trip to Kyoto first narrows the search by destination. High ratings for temples could then bring heritage sites forward.'],
    [6,'Low-fi wireframes','From the first rating to a day on the map.','The wireframes connect account setup, recommendations, trip creation and a post-visit rating. The list and map use the same stops, so a traveler can check the distance between two places without losing their order.'],
    [7,'Interface & technical concept','Would it fit before the train?','The Today screen puts the next departure above the day’s timeline. A separate form for travel captures arrival times and flight numbers. The proposed overlap check would flag a visit that leaves too little time to reach the station.']
  ],
  stillhere:[
    [8,'Context & existing products','What screens leave out.','A video call asks both partners to be free at once. TheTouch HB Ring reproduces a heartbeat, Bond Touch 4 sends a vibration and paired lamps exchange light. A pulse can be hard to interpret, a buzz feels like another alert, and a lamp stays at home. I wanted one object that could follow its wearer through the day.'],
    [9,'Trials 01–03','How much context does a tap need?','I compared a ping with text, a shared view through the rear camera and a live location. Each offered a different trade-off between reassurance, effort and privacy. A brief clip or an arrival cue could leave more control with the sender.'],
    [10,'Trials 04–05 & physical prototyping','From wrist to pendant.','Two hours of shared sound followed by an hour of conversation explored the effort of listening. A four-hour heartbeat light trial tested peripheral awareness. I explored light patterns on an LED matrix, then studied how a pendant could sit on a magnetic base.'],
    [11,'Product & storyboard','One gesture, two ways to receive it.','A watch can send a Ping while the phone adds Flame and Heart. During a commute, the pendant vibrates against the chest. At home, the same signal reaches the base as a soft light and a short tone. A reply can wait.']
  ],
  lightly:[
    [12,'Background & interviews','Where does a familiar route become difficult?','Interviews with older residents brought attention to dim steps and turns that are difficult to remember. I compared fixed signs, phones, wearables, voice instructions and floor markings by the effort they demand and how residents feel using them.'],
    [13,'Goals, experiments & system design','Put the instruction at the turn.','A floor arrow marks the junction where someone pauses. Warm wall lighting follows the walking pace and turns amber before a change of level. The test plan separates the visibility of a cue from the ability to follow it.'],
    [14,'Service blueprint & hardware','What happens behind a pool of light?','A UWB bracelet and fixed anchors supply a position to a local controller. The proposed controller selects nearby lights and projectors, then discards the location. The blueprint pairs each visible cue with the equipment and background tasks it needs.'],
    [15,'Product showcase','From waking up to walking at night.','The first light appears beside the bed. Further along, a projection marks a turn and amber light warns of a ramp. At night a low strip can lead to the bathroom while the rest of the room stays dim.']
  ],
  'non-places':[
    [16,'Context & team','What do we share in passing?','A six-person installation project about temporary belonging. My work included research, physical assembly, 3D modeling and video editing. The opening board credits the full team.'],
    [17,'Spatial research','Passing through a place.','We examined the characteristics of spaces organized around movement and consumption. A person may enter, complete a task and leave with little emotional connection to the space or the people around them.'],
    [18,'Concept development','A temporary sense of belonging.','We mapped the effects of standardization, mobility and digital interaction on identity. The installation translates the brief presence of a visitor into a change that another person can see.'],
    [19,'Making & installation','From sketch to shooting site.','Our team moved from design sketches and a capture script to 3D modeling and assembly. At the site we checked the connections and rehearsed the sequence before recording the installation.'],
    [20,'Interaction logic','The visitor changes the image.','An infrared distance sensor detects an approaching visitor. The air bag expands and contracts, changing the direction of light. Distance data also drives a noise effect in TouchDesigner, linking the projected image to movement in the room.'],
    [21,'Final outcome','See the installation in motion.','The film records how the physical structure and projected light respond as a visitor approaches.','https://youtu.be/5BXbyE5UqCc']
  ],
  'post-injury':[
    [22,'Background & research','How do you practice divided attention?','Police work can involve scanning a crowd while following a radio call. I investigated the challenges of practicing these skills during recovery and the limits of training alone.'],
    [23,'Research synthesis & ideation','Following a cue while moving.','The research led to a design question about combining sustained attention, visual scanning and movement. The concept brings these tasks together through rotating discs and light cues.'],
    [24,'Mechanical design','Making the mechanism visible.','A clear acrylic frame supports the motor and turntable. The component drawings show how the physical controls and moving parts fit together.'],
    [25,'Interaction flow & high fidelity','Four ways to train.','The app pairs with a headset and guides the user through four modes. One task combines a remote and gyroscope to align two discs. A change of light provides feedback before the session report.'],
    [26,'Fabrication & assembly','Building the sliding platform.','I assembled the discs, frames and interactive components, then connected the switching circuit. The build record traces the path from individual parts to a working mechanism.'],
    [27,'Prototype & reflection','What does a turning disc tell us?','I tested the headset, remote and sliding platform together. Seeing the discs and lights respond confirmed that the components communicated. Measuring changes in attention would require comparing sessions and studying transfer to everyday duties.','https://www.youtube.com/watch?v=fR_PI3IgRDM'],
    [28,'Future work','Adjusting to each person’s pace.','I would make the pace, session length and number of simultaneous tasks adjustable. Exploring other roles would begin with understanding which cues people need to notice under pressure.']
  ],
  'ready-set-shoot':[
    [29,'Context','The first step beyond a phone.','A new camera adds decisions about controls, equipment and exposure. I divided the experience into three moments when a beginner can act on a piece of guidance.'],
    [30,'Interview & roadmap','Where does the photographer pause?','I asked creator Ian Jiang to walk through recent shoots, including which control he reached for first and how he reacted to changing light. The journey curves are hypotheses for testing with beginners.'],
    [31,'01 / LensPal AR','Find the dial at home.','Identify a camera, align the guide and explore a control. The portrait exercise connects aperture adjustments to the amount of visible background detail.','/lenspal-ar/index.html'],
    [32,'02 / Pocket Pack','Check what goes with the tripod.','A packed tripod can still be missing its quick-release plate. Linked items keep that omission visible in the report and the bag view shows how weight is distributed.','/pocket-pack/index.html'],
    [33,'03 / Snap Helper','When the light changes.','Start with a planned shot, follow the route and adjust exposure in the viewfinder. A field note saves settings for the next visit.','/snap-helper/index.html']
  ]
}

