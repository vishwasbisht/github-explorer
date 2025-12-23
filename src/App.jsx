import React, { useEffect, useState } from 'react'
import RepoList from './components/RepoList'
import RepoChart from './components/RepoChart'

export default function App(){
  const [repos,setRepos]=useState([])
  const [query,setQuery]=useState("react")

  useEffect(()=>{
    fetch(`https://api.github.com/search/repositories?q=${query}&sort=stars`)
      .then(res=>res.json())
      .then(data=>setRepos(data.items||[]))
  },[query])

  return(
    <div className="p-6 bg-slate-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Open Source GitHub Explorer</h1>
      <input className="border p-2 mb-4 w-full" placeholder="Search repositories..."
        onKeyDown={e=>e.key==='Enter' && setQuery(e.target.value)} />
      <RepoChart repos={repos.slice(0,5)} />
      <RepoList repos={repos} />
    </div>
  )
}