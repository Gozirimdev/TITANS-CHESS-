import localforage from "localforage";

localforage.config({
  name: "coronate",
  storeName: "coronate_data",
});

export default localforage;
