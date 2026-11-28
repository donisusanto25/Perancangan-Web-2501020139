
// Mengambil daftar Pokemon dari API
let daftarPokemon = [];

async function tampilPokemon() {

    const pokemonList = document.getElementById("pokemonList");

    pokemonList.innerHTML = "<p>Memuat data Pokemon...</p>";

    try {

        // Mengambil daftar Pokemon
        const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=30"
        );

        const data = await response.json();

        // Mengambil detail setiap Pokemon
        const hasil = await Promise.all(
            data.results.map(async (pokemon) => {

                const detail = await fetch(pokemon.url);
                return await detail.json();

            })
        );

        daftarPokemon = hasil;

        tampilkanData(daftarPokemon);

    } catch (error) {

        pokemonList.innerHTML =
            "<p>Gagal mengambil data Pokemon.</p>";

        console.log(error);

    }

}


// Menampilkan Pokemon ke halaman
function tampilkanData(data) {

    const pokemonList = document.getElementById("pokemonList");

    pokemonList.innerHTML = "";

    if (data.length === 0) {
        pokemonList.innerHTML =
            "<p>Pokemon tidak ditemukan.</p>";
        return;
    }

    data.forEach(pokemon => {

        pokemonList.innerHTML += `

            <div class="pokemon-card bg-white p-3 rounded-lg shadow text-center">

                <img
                    src="${pokemon.sprites.front_default}"
                    class="w-32 h-32 mx-auto"
                >

                <h3 class="font-bold capitalize text-lg">
                    ${pokemon.name}
                </h3>

                <p class="text-gray-500 text-sm">
                    Nomor: ${pokemon.id}
                </p>

                <p class="text-sm capitalize">
                    Tipe: ${pokemon.types.map(t => t.type.name).join(", ")}
                </p>

                <button
                    onclick="lihatDetail(${pokemon.id})"
                    class="bg-red-500 text-white px-4 py-2 rounded mt-3 w-full">

                    Detail

                </button>

            </div>

        `;

    });

}


// Fungsi pencarian dan filter Pokemon
function cariPokemon() {

    const keyword = document.getElementById("searchInput").value.toLowerCase();

    const tipe = document.getElementById("filterType").value;

    const hasilFilter = daftarPokemon.filter(pokemon => {

        const namaCocok = pokemon.name.includes(keyword);

        const tipeCocok = tipe === "" ||
            pokemon.types.some(t => t.type.name === tipe);

        return namaCocok && tipeCocok;

    });

    tampilkanData(hasilFilter);

}


// Fungsi melihat detail Pokemon
function lihatDetail(id) {

    const pokemon = daftarPokemon.find(p => p.id === id);

    document.getElementById("detailNama").innerText =
        pokemon.name;

    document.getElementById("detailGambar").src =
        pokemon.sprites.front_default;

    document.getElementById("detailInfo").innerHTML = `

        <p><b>Nomor:</b> ${pokemon.id}</p>

        <p><b>Tinggi:</b> ${pokemon.height / 10} meter</p>

        <p><b>Berat:</b> ${pokemon.weight / 10} kg</p>

        <p><b>Tipe:</b>
            ${pokemon.types.map(t => t.type.name).join(", ")}
        </p>

        <p><b>Kemampuan:</b>
            ${pokemon.abilities.map(a => a.ability.name).join(", ")}
        </p>

    `;

    document.getElementById("detailPokemon")
        .classList.remove("hidden");

}


// Fungsi menutup detail
function tutupDetail() {

    document.getElementById("detailPokemon")
        .classList.add("hidden");

}


// Menjalankan website
tampilPokemon();
