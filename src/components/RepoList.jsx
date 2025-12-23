export default function RepoList({repos}){
  return(
    <div className="grid gap-4 mt-6">
      {repos.map(r=>(
        <div key={r.id} className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold">{r.full_name}</h2>
          <p>{r.description}</p>
          <div className="text-sm mt-2">⭐ {r.stargazers_count} | 🐞 {r.open_issues}</div>
        </div>
      ))}
    </div>
  )
}