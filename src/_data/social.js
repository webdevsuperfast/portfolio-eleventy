import { graphqlPaginate } from '../../graphql-client.js'

async function requestSocial() {
  let social = []

  const graphqlQuery = `query socialRequest($first: Int, $after: String) {
      menu(
        id: "Social Media"
        idType: NAME
        ) {
        menuItems(first: $first, after: $after) {
          nodes {
            id
            url
            target
            label
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }`

  try {
    social = await graphqlPaginate({
      operationName: 'socialRequest',
      query: graphqlQuery,
      connection: (data) => data?.menu?.menuItems,
    })
  } catch (error) {
    console.error(error)
  }

  const socialFormatted = social.map((item) => {
    return {
      id: item.id,
      label: item.label,
      url: item.url,
      target: item.target,
    }
  })

  return socialFormatted
}

export default requestSocial
