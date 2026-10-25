E(), _a(), Mu(), za(), bi(), Ve(), Qc(), Sn(), fs(), Un(), kt(), Xi(), jm(), wr(), T_0(), WGf(), SMe(), sh(), A2(), j1(), Vwl = "ide-pr-service", BPn = Qn("githubPRService"), qGf = `
fragment PullRequestFields on PullRequest {
  id
  number
  title
  url
  state
  isDraft
  body
  bodyHTML
  createdAt
  updatedAt
  author {
    login
  }
  repository {
    nameWithOwner
  }
  headRefName
  headRefOid
  baseRefName
  mergedAt
  closedAt
  mergeable
  mergeStateStatus
}
`, zGf = `
query GetPRComments($owner: String!, $repo: String!, $prNumber: Int!, $first: Int!, $after: String) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $prNumber) {
      reviewThreads(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          id
          isResolved
          isOutdated
          path
          line
          startLine
          originalLine
          originalStartLine
          diffSide
          comments(first: 100) {
            nodes {
              id
              body
              diffHunk
              author {
                login
                avatarUrl(size: 32)
              }
              createdAt
              updatedAt
            }
          }
        }
      }
    }
  }
}
`, VGf = `
query GetPRCheckContexts($owner: String!, $repo: String!, $prNumber: Int!, $first: Int!, $after: String) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $prNumber) {
      commits(last: 1) {
        nodes {
          commit {
            statusCheckRollup {
              contexts(first: $first, after: $after) {
                pageInfo {
                  hasNextPage
                  endCursor
                }
                nodes {
                  __typename
                  ... on CheckRun {
                    databaseId
                    name
                    conclusion
                    status
                    detailsUrl
                    text
                    summary
                    annotations(first: 50) {
                      nodes {
                        path
                        location {
                          start { line }
                          end { line }
                        }
                        annotationLevel
                        message
                        title
                      }
                    }
                  }
                  ... on StatusContext {
                    context
                    state
                    targetUrl
                    description
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
`, KGf = `
mutation ResolveReviewThread($threadId: ID!) {
  resolveReviewThread(input: { threadId: $threadId }) {
    thread {
      id
      isResolved
    }
  }
}
`, YGf = `
mutation AddPullRequestReviewComment($pullRequestId: ID!, $commitOID: GitObjectID!, $body: String!, $path: String!, $line: Int!, $side: DiffSide, $startLine: Int, $startSide: DiffSide) {
  addPullRequestReview(input: {
    pullRequestId: $pullRequestId
    commitOID: $commitOID
    event: COMMENT
    threads: [{
      body: $body
      path: $path
      line: $line
      side: $side
      startLine: $startLine
      startSide: $startSide
    }]
  }) {
    pullRequestReview {
      pullRequest {
        reviewThreads(last: 1) {
          nodes {
            id
            isResolved
            isOutdated
            path
            line
            startLine
            diffSide
            comments(first: 10) {
              nodes {
                id
                body
                author {
                  login
                  avatarUrl(size: 32)
                }
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    }
  }
}
`, XGf = `
mutation ReplyToReviewThread($threadId: ID!, $body: String!) {
  addPullRequestReviewThreadReply(input: {
    pullRequestReviewThreadId: $threadId
    body: $body
  }) {
    comment {
      id
      body
      author {
        login
        avatarUrl(size: 32)
      }
      createdAt
      updatedAt
      pullRequestReview {
        pullRequest {
          reviewThreads(first: 100) {
            nodes {
              id
              isResolved
              isOutdated
              path
              line
              startLine
              diffSide
              comments(first: 50) {
                nodes {
                  id
                  body
                  author {
                    login
                    avatarUrl(size: 32)
                  }
                  createdAt
                  updatedAt
                }
              }
            }
          }
        }
      }
    }
  }
}
`, QGf = `
${qGf}
query GetPRDetails($owner: String!, $repo: String!, $prNumber: Int!) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $prNumber) {
      # PR info + merge status
      ...PullRequestFields

      # Check/CI status
      commits(last: 1) {
        nodes {
          commit {
            statusCheckRollup {
              state
              contexts(first: 100) {
                pageInfo {
                  hasNextPage
                  endCursor
                }
                nodes {
                  __typename
                  ... on CheckRun {
				  				  databaseId
				  				  name
				  				  conclusion
				  				  status
				  				  detailsUrl
				  				  text
				  				  summary
				  				  annotations(first: 50) {
				  				    nodes {
				  				      path
				  				      location {
				  				        start { line }
				  				        end { line }
				  				      }
				  				      annotationLevel
				  				      message
				  				      title
				  				    }
				  				  }
				  				}
                  ... on StatusContext {
                    context
                    state
                    targetUrl
                    description
                  }
                }
              }
            }
            deployments(first: 10) {
              nodes {
                environment
                state
                latestStatus {
                  environmentUrl
                  logUrl
                  state
                }
              }
            }
          }
        }
      }

      # First page of review comments
      reviewThreads(first: 100) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          id
          isResolved
          isOutdated
          path
          line
          startLine
          diffSide
          comments(first: 100) {
            nodes {
              id
              body
              author {
                login
                avatarUrl(size: 32)
              }
              createdAt
              updatedAt
            }
          }
        }
      }

      # Top-level comments (not attached to any file)
      comments(first: 100) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          id
          body
          author {
            login
            avatarUrl(size: 32)
          }
          createdAt
          updatedAt
        }
      }
    }
  }
}
`, ZGf = `
query GetCurrentUser {
  viewer {
    login
  }
}
`, JGf = `
mutation MergePullRequest($pullRequestId: ID!, $mergeMethod: PullRequestMergeMethod!) {
  mergePullRequest(input: { pullRequestId: $pullRequestId, mergeMethod: $mergeMethod }) {
    pullRequest {
      merged
    }
  }
}
`, eqf = `
mutation ClosePullRequest($pullRequestId: ID!) {
  closePullRequest(input: { pullRequestId: $pullRequestId }) {
    pullRequest {
      id
      state
      closed
      closedAt
    }
  }
}
`, tqf = `
mutation EnableAutoMerge($pullRequestId: ID!, $mergeMethod: PullRequestMergeMethod!) {
  enablePullRequestAutoMerge(input: { pullRequestId: $pullRequestId, mergeMethod: $mergeMethod }) {
    pullRequest {
      id
      autoMergeRequest {
        enabledAt
      }
    }
  }
}
`, nqf = `
mutation DisableAutoMerge($pullRequestId: ID!) {
  disablePullRequestAutoMerge(input: { pullRequestId: $pullRequestId }) {
    pullRequest {
      id
      autoMergeRequest {
        enabledAt
      }
    }
  }
}
`, iqf = [/\.vercel\.app/i, /\.netlify\.app/i, /\.netlify\.com/i, /\.railway\.app/i, /\.onrender\.com/i, /\.herokuapp\.com/i, /\.amplifyapp\.com/i, /\.pages\.dev/i, /\.workers\.dev/i, /\.surge\.sh/i, /\.fly\.dev/i, /\.deno\.dev/i, /\.up\.railway\.app/i], rqf = [/vercel\.com\/integrations/i, /vercel\.com\/docs/i, /vercel\.com\/.*\/settings/i, /netlify\.com\/docs/i, /github\.com/i, /docs\./i], OPi = ["repo"], $lt = "github"