export interface pasien {
  id: number;
  name: string;
  birth: string;
  address: string;
  phone: string;
}

export const dataPasien: pasien[] = [
  {
    id: 1,
    name: "Ferdinand Sianturi",
    birth: "28 Januari 2004",
    address: "Jalan Pelita IV gg Serayu No 9",
    phone: "082172892090",
  },
  {
    id: 2,
    name: "Indra Tokashi",
    birth: "17 Mei 1940",
    address: "Jalan Pelita IV gg Sado No 10",
    phone: "082178982727",
  },
  {
    id: 3,
    name: "Adelina Sianturi",
    birth: "27 Juli 1945",
    address: "Jalan Pelita 5 gg Bayu No 10",
    phone: "98765456789083",
  },
  {
    id: 4,
    name: "Trysen Siska",
    birth: "27 Juli 2000",
    address: "Jalan Pelita 1 gg Romlah No 1",
    phone: "098765456789",
  },
  {
    id: 5,
    name: "Agus Suharto",
    birth: "19 Agustus 2011",
    address: "Jalan Lembur kuring",
    phone: "0987654567890",
  }
];
