import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Platform,
  StatusBar as RNStatusBar,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import Header from "./header";
import ItemKitcat from "./item-kitcat";
import Rating from "./rating";
import ModalRas from "./ModalRas";
import KomenRas from "./KomenRas";
import { AntDesign } from "@expo/vector-icons";

export default function App() {
  const [tampil, setTampil] = useState(false); // 🩷 praktek 7
  const [selectedCat, setSelectedCat] = useState(null);
  const [modalDetailVisible, setModalDetailVisible] = useState(false);
  const [modalKomenVisible, setModalKomenVisible] = useState(false);

  const dataRas = [
    {
      id: 0,
      nama: "Persian",
      gambar: require("./assets/persian.jpg"),
      rating: 5,
      deskripsi:
        "Kucing Persian terkenal dengan bulu panjangnya yang lembut dan wajah datarnya yang imut. Mereka penyayang, tenang, dan suka dimanja.",
    },
    {
      id: 1,
      nama: "British Short Hair",
      gambar: require("./assets/bsh.jpg"),
      rating: 5,
      deskripsi:
        "Kucing berbadan bulat dan bulu pendek tebal. Jinak, tenang, dan sangat cocok jadi teman keluarga di rumah.",
    },
    {
      id: 2,
      nama: "Bengal",
      gambar: require("./assets/bengal.jpg"),
      rating: 5,
      deskripsi:
        "Bengal memiliki corak mirip macan tutul. Aktif, cerdas, dan suka bermain air. Mereka penuh energi dan sangat interaktif.",
    },
    {
      id: 3,
      nama: "American Short Hair",
      gambar: require("./assets/ash.jpg"),
      rating: 5,
      deskripsi:
        "Dikenal tangguh dan mudah dirawat. Bulunya lembut dan mereka sangat ramah serta mudah beradaptasi dengan lingkungan baru.",
    },
    {
      id: 4,
      nama: "Russian Blue",
      gambar: require("./assets/rsb.jpg"),
      rating: 5,
      deskripsi:
        "Memiliki bulu abu kebiruan dan mata hijau menawan. Sifatnya kalem, lembut, dan sangat loyal terhadap pemiliknya.",
    },
    {
      id: 5,
      nama: "Maine Coon",
      gambar: require("./assets/mc.jpg"),
      rating: 5,
      deskripsi:
        "Kucing terbesar di dunia, lembut dan penyayang. Suka bermain dengan manusia dan punya bulu tebal seperti singa kecil.",
    },
  ];

  return (
    <SafeAreaView style={[styles.container, styles.safe]}>
      <ImageBackground
        style={styles.gambarBG}
        source={require("./assets/cing4.jpg")}
      >
        <ScrollView>
          <Header text="KITCAT" />

          <View style={styles.kucing}>
            <Text style={styles.kucingteks}>🐾 Kucing Imup Banget! 😻</Text>
          </View>
          <View style={styles.separator} />
          <Text style={styles.keterangan}>
            Kumpulan gambar kucing imut 😼 UAAAA ARRRGGHHHH!!!!!
          </Text>

          <View style={styles.rowGambar}>
            <View style={styles.item}>
              <Image
                style={styles.gambar}
                source={require("./assets/cing1.jpg")}
              />
              <Text style={styles.imageteks}>kucing melet</Text>
            </View>

            <View style={styles.item}>
              <Image
                style={styles.gambar}
                source={require("./assets/cing2.jpg")}
              />
              <Text style={styles.imageteks}>kucing jebew</Text>
            </View>

            <View style={styles.item}>
              <Image
                style={styles.gambar}
                source={require("./assets/cing3.jpg")}
              />
              <Text style={styles.imageteks}>kucing makan</Text>
            </View>

            <View style={styles.item}>
              <Image
                style={styles.gambar}
                source={require("./assets/cing5.jpg")}
              />
              <Text style={styles.imageteks}>kucing manja</Text>
            </View>

            <View style={styles.item}>
              <Image
                style={styles.gambar}
                source={require("./assets/cing6.jpg")}
              />
              <Text style={styles.imageteks}>kucing cemberut</Text>
            </View>

            <View style={styles.item}>
              <Image
                style={styles.gambar}
                source={require("./assets/cing7.jpg")}
              />
              <Text style={styles.imageteks}>kucing diem</Text>
            </View>
          </View>

          {/* Tombol IMUTTTT */}
          <View style={styles.pilihan}>
            <Text style={styles.apakah}>TEKAN KALO KUCING IMUT</Text>
            <TouchableOpacity
              style={styles.tombol}
              onPress={() => setTampil(!tampil)}
            >
              <Text style={styles.tombolTeks}>IMUTTTT</Text>
            </TouchableOpacity>
          </View>

          {/* ✅ Bagian interaktif (praktek 7) */}
          {tampil && (
            <>
              <Text style={styles.teksImut}>SEBERAPA IMUTT WOII</Text>
              <Rating
                defaultValue={0}
                onChange={(val) => console.log("Rating sekarang:", val)}
              />
            </>
          )}

          {/* Bagian Daftar Ras */}

          {/* Daftar Ras + 2 tombol per item */}
          <View style={styles.ras}>
            <ImageBackground
              style={styles.rasBG}
              source={require("./assets/cingbg.jpg")}
            >
              <Text style={styles.teksDaftarRas}>RAS KUCING</Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.daftarRas}
              >
                {dataRas.map((item) => (
                  <View key={item.id} style={styles.ItemKitcat}>
                    <Image style={styles.imageRas} source={item.gambar} />
                    <Text style={styles.teksRas}>{item.nama}</Text>
                    kanya—tinggal pastikan dua tombolnya ada dan handler-nya
                    membuka modal yang tepat:
                    <View style={styles.twoBtnRow}>
                      <TouchableOpacity
                        style={styles.smallBtn}
                        onPress={() => {
                          setSelectedCat(item);
                          setModalDetailVisible(true);
                        }}
                      >
                        <Text style={styles.smallBtnText}>Detail</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.smallBtn, styles.komenBtn]}
                        onPress={() => {
                          setSelectedCat(item);
                          setModalKomenVisible(true);
                        }}
                      >
                        <Text style={styles.smallBtnText}>Komentar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </ImageBackground>
          </View>

          {/* Bagian Hal yang Membahagiakan Kucing */}
          <View style={styles.senang}>
            <Text style={styles.header2}>🐾 Hal yang Membahagiakan Kucing</Text>

            <View style={styles.rowSenang}>
              <View style={styles.item}>
                <Image
                  style={styles.gambar}
                  source={require("./assets/cing8.jpg")}
                />
                <Text style={styles.imageteks}>MAKANNN</Text>
              </View>

              <View style={styles.item}>
                <Image
                  style={styles.gambar}
                  source={require("./assets/cing9.jpg")}
                />
                <Text style={styles.imageteks}>Dimanja aw 😫</Text>
              </View>

              <View style={styles.item}>
                <Image
                  style={styles.gambar}
                  source={require("./assets/cing10.jpg")}
                />
                <Text style={styles.imageteks}>Turu.. 😴</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Modal Detail Ras */}
        <ModalRas
          visible={modalDetailVisible}
          cat={selectedCat}
          onClose={() => setModalDetailVisible(false)}
        />
        {/* Modal Komentar */}
        <KomenRas
          vis={modalKomenVisible}
          setVisible={setModalKomenVisible}
          cat={selectedCat}
        />

        <StatusBar style="auto" />
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    // pastikan konten tidak berada di bawah status bar, khusus Android
    paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  kucing: {
    marginTop: 10,
    paddingLeft: 30,
    paddingRight: 30,
  },
  kucingteks: {
    fontWeight: "bold",
    fontSize: 20,
    color: "#5b0c28ff",
  },

  keterangan: {
    paddingLeft: 30,
    marginTop: 8,
    marginRight: 15,
    color: "#5b0c28ff",
  },
  separator: {
    borderBottomColor: "#5b0c28ff",
    borderBottomWidth: 2,
    width: 350,
    marginTop: 5,
    alignSelf: "center",
  },
  rowGambar: {
    flexDirection: "row", // bikin sejajar
    flexWrap: "wrap",
    justifyContent: "space-evenly", // beri jarak rata
    marginTop: 20,
    backgroundColor: "rgba(136, 57, 119, 0.2)",
    borderRadius: 15,
    padding: 10,
    margin: 10,
  },
  senang: {
    backgroundColor: "#F9BFD0",
    borderRadius: 15,
    padding: 10,
    marginTop: 40,
    marginRight: 10,
    marginBottom: 40,
    marginLeft: 10,
    shadowColor: "#5c0549ff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  rowSenang: {
    flexDirection: "row", // bikin sejajar
    flexWrap: "wrap",
    justifyContent: "space-evenly", // beri jarak rata
    marginTop: 20,
    marginBottom: 50,
  },

  item: {
    alignItems: "center", // biar icon & gambar rata tengah
  },
  gambar: {
    width: 100,
    height: 100,
    borderRadius: 15,
    borderWidth: 4,
    borderColor: "#e1a2b8ff",
    margin: 5,
  },
  imageteks: {
    color: "#5b0c28ff",
    fontSize: 14,
    fontWeight: "bold",
  },
  icon: {
    marginTop: 5,
  },
  rowHeart: {
    flexDirection: "row", // bikin sejajar
    flexWrap: "wrap",
    justifyContent: "space-around", // beri jarak rata
    margin: 10,
  },
  gambarBG: {
    flex: 1,
    width: "100%",
    resizeMode: "cover",
    position: "relative", // ⬅️ biar anak-anaknya bisa tampil di atas
    zIndex: 0,
  },
  apakah: {
    fontSize: 24,
    marginTop: 40,
    fontWeight: "bold",
    color: "#5b0c28ff",
    alignSelf: "center",
  },
  tombol: {
    width: 130,
    height: 50,
    backgroundColor: "rgba(223, 0, 130, 0.3)",
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 20,
  },
  tombolTeks: {
    color: "#5b0c28ff",
    fontSize: 15,
    fontWeight: "bold",
  },
  rating: {
    width: 80,
    paddingLeft: 10,
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "space-evenly",
  },
  header2: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "bold",
    color: "#5b0c28ff",
    alignSelf: "center",
  },
  scrollContent: {
    paddingBottom: 40,
  },

  teksDaftarRas: {
    color: "#5b0c28ff",
    fontSize: 30,
    fontWeight: "bold",
    marginLeft: 130,
    padding: 20,
  },
  bgRas: {
    width: "95%",
    alignSelf: "center",
    borderRadius: 20,
    paddingVertical: 15,
    paddingHorizontal: 10,
    // tinggi secukupnya; biarkan konten menentukan tinggi
    // atau kalau mau fixed tinggi:
    // minHeight: 200,
  },
  ras: {
    marginTop: 40,
    shadowColor: "#5c0549ff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  daftarRas: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    paddingBottom: 40,
  },
  smallBtnText: {
    width: 100,
    height: 35,
    backgroundColor: "white",
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 20,
    fontSize: 14,
    textAlign: "center",
    padding: 9,
    fontWeight: "bold",
    color: "#5b0c28ff",
  },
  ItemKitcat: {
    flexDirection: "line",
    flexDirection: "column", // ✅ gambar di atas, teks di bawah
    alignItems: "center", // ✅ rata tengah horizontal
    justifyContent: "center", // ✅ rata tengah vertikal
    backgroundColor: "#F9BFD0",
    borderRadius: 15,
    padding: 10,
    marginHorizontal: 20,
    marginVertical: 6,
    width: 150, // lebar tetap
    shadowColor: "#5c0549ff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  imageRas: {
    width: 100,
    height: 100,
    borderRadius: 15,
    margin: 5,
  },
  teksRas: {
    fontSize: 18,
    fontWeight: "600",
    color: "#5b0c28ff",
    textAlign: "center", // ✅ teks rata tengah
  },
  teksImut: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: "bold",
    color: "#5b0c28ff",
    textAlign: "center",
  },
});
