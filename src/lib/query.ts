import { sanityClient } from './sanity'

export const getSiteConfig = async () => {
  const config = await sanityClient.fetch(`*[_type == "siteConfig"][0]`)
  return config
}

export const getProjects = async () => {
  const projects = await sanityClient.fetch(
    `*[_type == "project"] | order(orderRank) {
      title,
      description,
      image,
      technologies,
      liveUrl,
      githubUrl
    }`
  )
  return projects
}

export const getSkills = async () => {
  const skills = await sanityClient.fetch(
    `*[_type == "skill"] | order(orderRank) {
      name,
      icon,
      level
    }`
  )
  return skills
}