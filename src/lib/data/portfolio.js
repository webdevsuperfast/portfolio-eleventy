import { graphqlPaginate } from '../graphql-client.js'

async function requestPortfolio() {
  const portfolios = []

  const graphqlQuery = `query portfolioRequest($first: Int, $after: String) {
      allPortfolio(
        first: $first
        after: $after
        where: {orderby: {field: TITLE, order: ASC}}
        ) {
        nodes {
          portfolioCategories {
            nodes {
              slug
              name
            }
          }
          clientInformation {
            clientName
            clientWebsite
            technologies {
              technology
            }
          }
          featuredImage {
            node {
              altText
              thumbnail: sourceUrl(size: PORTFOLIO_THUMBNAIL)
              featuredPortfolio: sourceUrl(size: PORTFOLIO_FEATURED)
              featuredImage: sourceUrl
            }
          }
          id
          content
          title
          excerpt
          slug
          databaseId
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }`

  try {
    const portfolioNodes = await graphqlPaginate({
      operationName: 'portfolioRequest',
      query: graphqlQuery,
      connection: (data) => data?.allPortfolio,
    })

    for (const item of portfolioNodes) {
      const thumbnail =
        item.featuredImage &&
        item.featuredImage.node &&
        item.featuredImage.node.thumbnail
          ? item.featuredImage.node.thumbnail
          : null

      const featuredPortfolio =
        item.featuredImage &&
        item.featuredImage.node &&
        item.featuredImage.node.featuredPortfolio
          ? item.featuredImage.node.featuredPortfolio
          : null

      const categories = item.portfolioCategories.nodes
        .map((category) => category.slug)
        .join(' ')
      const categoriesData = item.portfolioCategories.nodes
        .map((category) => category.slug)
        .join(',')

      portfolios.push({
        id: item.databaseId,
        title: item.title,
        slug: item.slug,
        content: item.content,
        excerpt: item.excerpt,
        thumbnail: thumbnail,
        featuredPortfolio: featuredPortfolio,
        featuredImage:
          item.featuredImage &&
          item.featuredImage.node &&
          item.featuredImage.node.featuredImage
            ? item.featuredImage.node.featuredImage
            : null,
        imageAlt:
          item.featuredImage &&
          item.featuredImage.node &&
          item.featuredImage.node.altText
            ? item.featuredImage.node.altText
            : null,
        category: categories,
        clientName: item.clientInformation?.clientName,
        clientWebsite: item.clientInformation?.clientWebsite,
        technologies: (item.clientInformation?.technologies || [])
          .map((entry) => entry.technology)
          .filter(Boolean),
        dataGroups: categoriesData,
      })
    }

    return portfolios
  } catch (error) {
    console.error(error)
    return [] // Return empty array in case of error
  }
}

export default requestPortfolio
