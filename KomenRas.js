// KomenRas.js
import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';

export default function KomenRas({ vis, setVisible, cat }) {
  const [dataKomentar, setDataKomentar] = useState([
    { id: 1, from: 'peter',  teks: 'Lucu banget ras ini!' },
    { id: 2, from: 'parker', teks: 'Pengen adopsi 🥹' },
  ]);
  const [teksInput, setTeksInput] = useState('');

  const isVisible = vis === true;

  const addKomentar = () => {
    const t = teksInput.trim();
    if (!t) return;
    setDataKomentar(prev => [
      ...prev,
      { id: `${Date.now()}`, from: 'someone', teks: t },
    ]);
    setTeksInput('');
  };

  return (
    <Modal transparent animationType="fade" visible={isVisible}>
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Text style={styles.title}>
            💬 Komentar untuk {cat?.nama ?? 'Ras Ini'}
          </Text>

          <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 6 }}>
            {dataKomentar.map(kom => (
              <View key={kom.id} style={styles.itemKomentar}>
                <Text style={styles.userKomentar}>{kom.from}</Text>
                <Text style={styles.teksKomentar}>{kom.teks}</Text>
              </View>
            ))}
          </ScrollView>

          <TextInput
            style={styles.input}
            placeholder="Tulis komentar kamu…"
            value={teksInput}
            onChangeText={setTeksInput}
            multiline
          />

          <View style={styles.rowBtn}>
            <TouchableOpacity style={[styles.btn, styles.btnPink]} onPress={addKomentar}>
              <Text style={styles.btnTextPink}>KIRIM</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnClose]} onPress={() => setVisible(false)}>
              <Text style={styles.btnTextClose}>TUTUP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // === disamakan dengan ModalRas ===
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // sama
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: 320,
    backgroundColor: '#fff',
    borderRadius: 25,
    alignItems: 'stretch',
    padding: 20,
    shadowColor: '#ff4b9a',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
  },
  // === isi KomenRas ===
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5b0c28ff',
    textAlign: 'center',
    marginBottom: 10,
  },
  list: {
    maxHeight: 220,
    marginBottom: 10,
  },
  itemKomentar: { marginBottom: 8 },
  userKomentar: { fontWeight: '700', color: '#5b0c28ff', marginBottom: 2 },
  teksKomentar: { color: '#333' },
  input: {
    minHeight: 80,
    borderColor: '#ffb3d9',
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 10,
    textAlignVertical: 'top',
    color: '#333',
    marginTop: 6,
  },
  rowBtn: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
  },
  btn: {
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 18,
  },
  btnPink: {
    backgroundColor: '#ffb3d9',
    shadowColor: '#ff4b9a',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },
  btnTextPink: { color: '#5b0c28ff', fontWeight: '700' },
  btnClose: {
    backgroundColor: 'rgba(8,8,8,0.08)',
  },
  btnTextClose: { color: '#070707ff', fontWeight: '700' },
});
