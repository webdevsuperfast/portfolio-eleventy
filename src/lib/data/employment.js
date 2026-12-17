import { graphqlPaginate } from '../graphql-client.js'

const parseMonthYear = (value) => {
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? 0 : parsed
}

async function requestEmployment() {
  let experiences = []

  const graphqlQuery = `query experienceRequest($first: Int, $after: String) {
      experiences(first: $first, after: $after) {
        nodes {
          databaseId
          title
          excerpt
          slug
          experienceDetails {
            experienceCompany
            experiencePosition
            experienceDate {
              start
              end
            }
            experienceSummary {
              list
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
    experiences = await graphqlPaginate({
      operationName: 'experienceRequest',
      query: graphqlQuery,
      connection: (data) => data?.experiences,
    })
  } catch (error) {
    console.error(error)
  }

  const result = experiences
    .map((item) => {
      const details = item.experienceDetails ?? {}
      const start = details.experienceDate?.start ?? ''
      const end = details.experienceDate?.end ?? ''

      return {
        id: item.databaseId,
        title: item.title,
        excerpt: item.excerpt,
        slug: item.slug,
        company: details.experienceCompany || item.title,
        position: details.experiencePosition,
        start,
        end,
        startYear: start.match(/\d{4}/)?.[0] ?? '',
        summary: (details.experienceSummary ?? [])
          .map((entry) => entry.list)
          .filter(Boolean),
      }
    })
    .sort(
      (a, b) =>
        parseMonthYear(b.start) - parseMonthYear(a.start) ||
        parseMonthYear(b.end) - parseMonthYear(a.end)
    )

  if (!result.length) {
    console.warn(
      'employment: no experiences returned — the Employment sheet and its nav item will be hidden.'
    )
  }

  return result
}

export default requestEmployment
