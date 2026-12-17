import { graphqlPaginate } from '../graphql-client.js'

async function requestTestimonial() {
  let testimonials = []

  const graphqlQuery = `query testimonialRequest($first: Int, $after: String) {
      testimonials(
        first: $first
        after: $after
        where: {orderby: {field: TITLE, order: ASC}}
        ) {
        nodes {
          content
          featuredImage {
            node {
              altText
              thumbnail: sourceUrl(size: PORTFOLIO_THUMBNAIL)
              featuredImage: sourceUrl
            }
          }
          title
          slug
          date
          testimonialId
          testimonialDetails {
            testimonialLocation
            testimonialScore
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }`

  try {
    testimonials = await graphqlPaginate({
      operationName: 'testimonialRequest',
      query: graphqlQuery,
      connection: (data) => data?.testimonials,
    })
  } catch (error) {
    console.error(error)
  }

  const testimonialsFormatted = testimonials.map((item) => {
    return {
      id: item.testimonialId,
      title: item.title,
      slug: item.slug,
      date: item.date,
      content: item.content,
      image:
        item.featuredImage &&
        item.featuredImage.node &&
        item.featuredImage.node.featuredImage
          ? item.featuredImage.node.featuredImage
          : null,
      imageAlt:
        item.featuredImage && item.featuredImage.node
          ? item.featuredImage.node.altText
          : null,
      location: item.testimonialDetails?.testimonialLocation,
      score: item.testimonialDetails?.testimonialScore,
    }
  })

  return testimonialsFormatted
}

export default requestTestimonial
