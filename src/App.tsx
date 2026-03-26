import { useState, useEffect } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");

  // ===== ITEMS =====
  const [tops, setTops] = useState([]);
  const [bottoms, setBottoms] = useState([]);
  const [shoes, setShoes] = useState([]);
  const [outers, setOuters] = useState([]);

  const [hats, setHats] = useState([]);
  const [bags, setBags] = useState([]);
  const [necklaces, setNecklaces] = useState([]);
  const [jewelry, setJewelry] = useState([]);

  const [favorites, setFavorites] = useState([]);

  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("tops");

  const [selected, setSelected] = useState({
    outer: null,
    top: null,
    bottom: null,
    shoes: null,
    hat: null,
    bag: null,
    necklace: null,
    jewelry: null
  });

  // ================= LOAD =================
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(savedUser);
      loadData(savedUser);
      loadFav(savedUser);
    }
  }, []);

  const login = () => {
    if (!username) return alert("Isi nama dulu!");
    setUser(username);
    localStorage.setItem("user", username);
    loadData(username);
    loadFav(username);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const loadData = (u) => {
    const data = JSON.parse(localStorage.getItem("outfits_" + u)) || {};

    setTops(data.tops || []);
    setBottoms(data.bottoms || []);
    setShoes(data.shoes || []);
    setOuters(data.outers || []);

    setHats(data.hats || []);
    setBags(data.bags || []);
    setNecklaces(data.necklaces || []);
    setJewelry(data.jewelry || []);
  };

  const saveData = (u, data) => {
    localStorage.setItem("outfits_" + u, JSON.stringify(data));
  };

  const loadFav = (u) => {
    const data = JSON.parse(localStorage.getItem("fav_" + u)) || [];
    setFavorites(data);
  };

  const saveFav = (list) => {
    localStorage.setItem("fav_" + user, JSON.stringify(list));
  };

  // ================= ADD ITEM =================
  const addItem = () => {
    if (!name || !image) return alert("Isi lengkap!");

    const item = { id: Date.now(), name, image };

    let data = {
      tops,
      bottoms,
      shoes,
      outers,
      hats,
      bags,
      necklaces,
      jewelry
    };

    if (category === "tops") {
      data.tops = [...tops, item];
      setTops(data.tops);
    }
    if (category === "bottoms") {
      data.bottoms = [...bottoms, item];
      setBottoms(data.bottoms);
    }
    if (category === "shoes") {
      data.shoes = [...shoes, item];
      setShoes(data.shoes);
    }
    if (category === "outers") {
      data.outers = [...outers, item];
      setOuters(data.outers);
    }

    if (category === "hats") {
      data.hats = [...hats, item];
      setHats(data.hats);
    }
    if (category === "bags") {
      data.bags = [...bags, item];
      setBags(data.bags);
    }
    if (category === "necklaces") {
      data.necklaces = [...necklaces, item];
      setNecklaces(data.necklaces);
    }
    if (category === "jewelry") {
      data.jewelry = [...jewelry, item];
      setJewelry(data.jewelry);
    }

    saveData(user, data);

    setName("");
    setImage(null);
  };

  // ================= DELETE =================
  const deleteItem = (type, id) => {
    const remove = (arr) => arr.filter((i) => i.id !== id);

    const data = {
      tops: type === "tops" ? remove(tops) : tops,
      bottoms: type === "bottoms" ? remove(bottoms) : bottoms,
      shoes: type === "shoes" ? remove(shoes) : shoes,
      outers: type === "outers" ? remove(outers) : outers,
      hats: type === "hats" ? remove(hats) : hats,
      bags: type === "bags" ? remove(bags) : bags,
      necklaces: type === "necklaces" ? remove(necklaces) : necklaces,
      jewelry: type === "jewelry" ? remove(jewelry) : jewelry
    };

    setTops(data.tops);
    setBottoms(data.bottoms);
    setShoes(data.shoes);
    setOuters(data.outers);
    setHats(data.hats);
    setBags(data.bags);
    setNecklaces(data.necklaces);
    setJewelry(data.jewelry);

    saveData(user, data);
  };

  // ================= SELECT =================
  const select = (type, item) => {
    setSelected((prev) => ({ ...prev, [type]: item }));
  };

  // ================= FAVORITE FIX =================
  const saveFavorite = () => {
    const clean = {
      id: Date.now(),
      outer: selected.outer || null,
      top: selected.top || null,
      bottom: selected.bottom || null,
      shoes: selected.shoes || null,
      hat: selected.hat || null,
      bag: selected.bag || null,
      necklace: selected.necklace || null,
      jewelry: selected.jewelry || null
    };

    const newFav = [...favorites, clean];
    setFavorites(newFav);
    saveFav(newFav);
  };

  const deleteFavorite = (id) => {
    const newFav = favorites.filter((f) => f.id !== id);
    setFavorites(newFav);
    saveFav(newFav);
  };

  const loadFavorite = (fav) => {
    setSelected(fav);
  };

  // ================= RANDOM =================
  const pick = (arr) =>
    arr.length ? arr[Math.floor(Math.random() * arr.length)] : null;

  const randomize = () => {
    setSelected({
      outer: outers.length ? pick(outers) : null,
      top: tops.length ? pick(tops) : null,
      bottom: bottoms.length ? pick(bottoms) : null,
      shoes: shoes.length ? pick(shoes) : null,
      hat: hats.length ? pick(hats) : null,
      bag: bags.length ? pick(bags) : null,
      necklace: necklaces.length ? pick(necklaces) : null,
      jewelry: jewelry.length ? pick(jewelry) : null
    });
  };

  const reset = () => {
    setSelected({
      outer: null,
      top: null,
      bottom: null,
      shoes: null,
      hat: null,
      bag: null,
      necklace: null,
      jewelry: null
    });
  };

  // ================= CARD =================
  const Card = ({ title, list, type }) => (
    <div style={{ marginBottom: 25 }}>
      <h3>{title}</h3>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {list.map((item) => (
          <div
            key={item.id}
            onClick={() => select(type, item)}
            style={{
              background: "#fff",
              color: "#000",
              padding: 10,
              borderRadius: 10
            }}
          >
            <img src={item.image} width={100} height={100} />
            <button onClick={(e) => {
              e.stopPropagation();
              deleteItem(type, item.id);
            }}>❌</button>
          </div>
        ))}
      </div>
    </div>
  );

  // ================= LOGIN =================
  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        <h1>Login</h1>
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
        <button onClick={login}>Masuk</button>
      </div>
    );
  }

  return (
    <div style={{ background: "#111", color: "white", minHeight: "100vh", padding: 20 }}>

      <h1>OUTFIT BUILDER</h1>

      {/* DISPLAY */}
      <div style={{
        width: 550,
        height: 500,
        margin: "auto",
        background: "#fff",
        borderRadius: 20,
        color: "black",
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gridTemplateRows: "120px 120px 120px 120px",
        gap: 10,
        padding: 20
      }}>
        <div>{selected.hat?.image && <img src={selected.hat.image} width={80} />}</div>
        <div>{selected.outer?.image && <img src={selected.outer.image} width={100} />}</div>
        <div>{selected.necklace?.image && <img src={selected.necklace.image} width={80} />}</div>

        <div>{selected.bag?.image && <img src={selected.bag.image} width={80} />}</div>
        <div>{selected.top?.image && <img src={selected.top.image} width={120} />}</div>
        <div>{selected.jewelry?.image && <img src={selected.jewelry.image} width={80} />}</div>

        <div></div>
        <div>{selected.bottom?.image && <img src={selected.bottom.image} width={140} />}</div>
        <div></div>

        <div></div>
        <div>{selected.shoes?.image && <img src={selected.shoes.image} width={120} />}</div>
        <div></div>
      </div>

      {/* FAVORITE */}
      <h2>⭐ Favorites</h2>

      {favorites.map((f) => (
        <div key={f.id} style={{ background: "#fff", color: "#000", margin: 10, padding: 10 }}>
          
          <div style={{ display: "flex", gap: 5 }}>
            {f.hat?.image && <img src={f.hat.image} width={50} />}
            {f.outer?.image && <img src={f.outer.image} width={50} />}
            {f.necklace?.image && <img src={f.necklace.image} width={50} />}
            {f.bag?.image && <img src={f.bag.image} width={50} />}
            {f.top?.image && <img src={f.top.image} width={50} />}
            {f.jewelry?.image && <img src={f.jewelry.image} width={50} />}
            {f.bottom?.image && <img src={f.bottom.image} width={50} />}
            {f.shoes?.image && <img src={f.shoes.image} width={50} />}
          </div>

          <button onClick={() => loadFavorite(f)}>Load</button>
          <button onClick={() => deleteFavorite(f.id)}>Hapus</button>
        </div>
      ))}

      {/* BUTTON */}
      <div style={{ textAlign: "center" }}>
        <button onClick={randomize}>🎲 Random</button>
        <button onClick={reset}>Reset</button>
        <button onClick={saveFavorite}>⭐ Save Favorite</button>
      </div>

      {/* INPUT */}
      <h3>Tambah Item</h3>

      <input value={name} onChange={(e) => setName(e.target.value)} />

      <input type="file" onChange={(e) => {
        const r = new FileReader();
        r.onload = () => setImage(r.result);
        r.readAsDataURL(e.target.files[0]);
      }} />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="tops">Atasan</option>
        <option value="bottoms">Bawahan</option>
        <option value="shoes">Sepatu</option>
        <option value="outers">Outer</option>

        <option value="hats">Topi</option>
        <option value="bags">Tas</option>
        <option value="necklaces">Kalung</option>
        <option value="jewelry">Perhiasan</option>
      </select>

      <button onClick={addItem}>Tambah</button>

      {/* COLLECTION */}
      <Card title="Atasan" list={tops} type="top" />
      <Card title="Bawahan" list={bottoms} type="bottom" />
      <Card title="Sepatu" list={shoes} type="shoes" />
      <Card title="Outer" list={outers} type="outer" />

      <Card title="Topi" list={hats} type="hats" />
      <Card title="Tas" list={bags} type="bags" />
      <Card title="Kalung" list={necklaces} type="necklaces" />
      <Card title="Perhiasan" list={jewelry} type="jewelry" />

    </div>
  );
}