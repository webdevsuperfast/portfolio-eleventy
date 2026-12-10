import { graphqlPaginate } from '../../graphql-client.js'

const requestCategory = async () => {
  let categories = []

  const graphqlQuery = `query categoryRequest($first: Int, $after: String) {
      portfolioCategories(
        first: $first
        after: $after
        where: {orderby: NAME, order: ASC, hideEmpty: true}
        ) {
        nodes {
          name
          portfolioCategoryId
          slug
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }`

  try {
    categories = await graphqlPaginate({
      operationName: 'categoryRequest',
      query: graphqlQuery,
      connection: (data) => data?.portfolioCategories,
    })
  } catch (error) {
    console.error(error)
  }

  const categoriesFormatted = categories.map((item) => {
    return {
      id: item.portfolioCategoryId,
      name: item.name,
      slug: item.slug,
      filter: item.slug,
    }
  })

  categoriesFormatted.unshift({
    id: 0,
    name: 'All',
    slug: 'all',
    filter: 'all',
  })

  return categoriesFormatted
}

export default requestCategory
