export async function fetchAnimeList(limit: number = 10, page: number = 1, query: string = "") {
  let url = `https://api.jikan.moe/v4/anime?limit=${limit}&page=${page}`;
  if (query) {
    url += `&q=${encodeURIComponent(query)}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error("Gagal mengambil data anime.");
  const data = await res.json();
  return {
    data: data.data,
    pagination: data.pagination
  };
}

export async function fetchAnimeDetail(id: string | number) {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
  if (!res.ok) throw new Error("Gagal mengambil detail anime.");
  const data = await res.json();
  return data.data;
}
