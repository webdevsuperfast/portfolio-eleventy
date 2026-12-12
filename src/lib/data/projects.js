import { graphqlPaginate } from '../graphql-client.js'

async function requestProjects() {
  const projects = []

  const graphqlQuery = `query projectsRequest($first: Int, $after: String) {
      projects(
        first: $first
        after: $after
        where: {orderby: {field: DATE, order: DESC}}
        ) {
        nodes {
          databaseId
          title
          slug
          link
          content
          featuredImage {
            node {
              altText
              sourceUrl
            }
          }
          projectDetails {
            url
          }
          types {
            nodes {
              name
              slug
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }`

  try {
    const projectNodes = await graphqlPaginate({
      operationName: 'projectsRequest',
      query: graphqlQuery,
      connection: (data) => data?.projects,
    })

    for (const item of projectNodes) {
      projects.push({
        id: item.databaseId,
        title: item.title,
        slug: item.slug,
        content: item.content,
        image:
          item.featuredImage && item.featuredImage.node
            ? item.featuredImage.node.sourceUrl
            : null,
        imageAlt:
          item.featuredImage && item.featuredImage.node
            ? item.featuredImage.node.altText
            : null,
        url: item.projectDetails.url || item.link || null,
        types: (item.types?.nodes ?? []).map((type) => type.name),
      })
    }

    return projects
  } catch (error) {
    console.error(error)
    return [] // Return empty array in case of error
  }
}

export default requestProjects
