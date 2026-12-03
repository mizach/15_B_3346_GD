class SaldoTidakCukupError extends Error {
  constructor(message) {
    super(message);
    this.name = "SaldoTidakCukupError";
  }
}

function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
  try {
    if (
      typeof saldo !== "number" ||
      typeof nominalTarik !== "number" ||
      nominalTarik <= 0
    ) {
      throw new Error("Nominal penarikan harus berupa angka positif!");
    }

    if (nominalTarik > saldo) {
      throw new SaldoTidakCukupError("Saldo tidak mencukupi untuk penarikan!");
    }

    const sisaSaldo = saldo - nominalTarik;
    console.log(
      `[Kelas ${kelas} - NPM ${npm}] Penarikan Rp ${nominalTarik} berhasil! Sisa saldo: Rp ${sisaSaldo}`
    );
  } catch (error) {
    if (error instanceof SaldoTidakCukupError) {
      console.error(
        `[Kelas ${kelas} - NPM ${npm}] [CUSTOM ERROR] ${error.name}: ${error.message}`
      );
    } else {
      console.error(
        `[Kelas ${kelas} - NPM ${npm}] [VALIDASI GAGAL] ${error.message}`
      );
    }
  }
}

const npm = "251713346";
const kelas = "B";

prosesPenarikan(npm, kelas, 500000, 0);
prosesPenarikan(npm, kelas, 500000, 750000);
prosesPenarikan(npm, kelas, 500000, 200000);