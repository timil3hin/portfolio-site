import { createClient } from './supabase/server'

export const getSiteConfig = async () => {
  const supabase = await createClient()
  const { data: config } = await supabase
    .from('site_config')
    .select('*')
    .single()
  return config
}

export const getProjects = async () => {
  const supabase = await createClient()
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('order_rank')
  return projects
}

export const getSkills = async () => {
  const supabase = await createClient()
  const { data: skills } = await supabase
    .from('skills')
    .select('*')
    .order('order_rank')
  return skills
}
