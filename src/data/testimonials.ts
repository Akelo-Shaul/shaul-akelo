export type Testimonial = {
    quote: string
    name: string
    role: string
    // A real photo of this person, with their permission. Leave it out and the slider shows
    // their initials instead — never a stand-in image.
    photo?: string
}


export const testimonials: Testimonial[] = [
  {
    quote:
      'Unrivaled customer service, cutting edge design and quality. Shaul is firmly lodged in our list of preferred collaborators for any project where craft matters.',
    name: 'Isaac Nyabuto',
    role: 'Managing Director, Citicloud Technology',
  },
  {
    quote:
      'Working with Shaul felt less like a vendor relationship and more like a design partnership. Every detail was considered, every deadline met without compromise.',
    name: 'Carol Claris',
    role: 'CEO, Café Polyglotte Kenya',
  },
  // {
  //   quote:
  //     'The level of precision and care brought to our showroom build was extraordinary. Clients walk in and immediately feel the difference good craftsmanship makes.',
  //   name: 'Daniel Okafor',
  //   role: 'Creative Director, Okafor Studio',
  //   photo: '/testimonials/daniel.jpg',
  // },
  {
    quote:
      'A rare combination of technical mastery and genuine creative vision. Shaul made our most ambitious specifications feel achievable, then exceeded them.',
    name: 'Elisha Abade',
    role: 'Professor, University of Nairobi',
  },
  // {
  //   quote:
  //     'We trust Shaul with our most demanding clients. The work consistently elevates the architecture and the client experience around it.',
  //   name: 'Marco Reinhardt',
  //   role: 'Partner, Reinhardt + Klein',
  //   photo: '/testimonials/marco.jpg',
  // },
]
