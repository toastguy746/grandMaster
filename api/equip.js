module.exports = async (req, res) => {
  const KEY = live_62c3aa217d67f528deb17fa6cf2d6c1d0a3beb9393bf5f7216bf1240deb79dccefe8d04e6d233bd35cf2fabdeb93fb0d;
  if (!KEY) return res.status(500).json({ error: "NEXON_API_KEY 설정이 없어" });
  const api = async url => {
    const r = await fetch("https://open.api.nexon.com/maplestory/v1/" + url, { headers: { "x-nxopen-api-key": KEY } });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error?.message || "API 오류 " + r.status);
    return j;
  };
  try {
    const { ocid } = await api("id?character_name=" + encodeURIComponent(req.query.name || ""));
    const basic = await api("character/basic?ocid=" + ocid);
    const data = await api("character/item-equipment?ocid=" + ocid);
    res.status(200).json({ basic, items: data.item_equipment, presets: [1, 2, 3].map(n => data["item_equipment_preset_" + n] || []) });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};