    const mobiles = {
        iphone: {
            iphone7: {
                processor: "Snapdragon 8 Gen 2",
                memory: { ram: 12, storage: 512 },
                camera: { rear: { main: 200, ultrawide: 12, telephoto: 10, telephotoPeriscope: 10 }, front: 10 },
                brand: "iphone", battery: 5000, operatingSystem: "Android 13",
                specialFeatures: ["S Pen support", "Ultrasonic fingerprint sensor"],
            },
            iphone8: { 
                processor: "Snapdragon 12 Gen 5",
                memory: { ram: 8, storage: 256 },
                camera: { rear: { main: 180, ultrawide: 15, telephoto: 10, telephotoPeriscope: 20 }, front: 12 },
                battery: 8000, operatingSystem: "iPhone 8",
                specialFeatures: ["S Pen support", "Ultrasonic fingerprint sensor"],
            },
            iphoneX: {
                processor: "Snapdragon 5 Gen 4",
                memory: { ram: 8, storage: 256 },
                camera: { rear: { main: 130, ultrawide: 16, telephoto: 10, telephotoPeriscope: 18 }, front: 14 },
                battery: 6000, operatingSystem: "iPhone X",
                specialFeatures: ["S Pen support", "Ultrasonic fingerprint sensor"],
            }
        },
        xiomi: {
            redmiA2: {
                modelName: "Mi 12 Pro",
                display: { size: 6.73, resolution: "3200 x 1440", panelType: "AMOLED", refreshRate: 120 },
                processor: "Snapdragon 8 Gen 1", memory: { ram: 8, storage: 256 },
                camera: { rear: { main: "50MP", ultrawide: "50MP", telephoto: "48MP" }, front: "32MP" },
                battery: 4600, operatingSystem: "Android 12", specialFeatures: ["Wireless charging", "In-display fingerprint sensor"],
            },
            redmi10: {
                modelName: "Mi 8 Pro", display: { size: 5.73, resolution: "3000 x 1320", panelType: "AMOLED", refreshRate: 100 },
                processor: "Snapdragon 7 Gen 5", memory: { ram: 12, storage: 256 },
                camera: { rear: { main: "50MP", ultrawide: "50MP", telephoto: "48MP" }, front: "32MP" },
                battery: 5000, operatingSystem: "Android 11", specialFeatures: ["Wireless charging", "In-display fingerprint sensor"],
            },
        },
        samsung: {
            samsung_Galaxy_S24: {
                brand: "Samsung", model: "Galaxy S24 Ultra", displaySize: 6.8, displayResolution: "3088x1440",
                processor: "Snapdragon 8 Gen 2", memory: { ram: 12, storage: 512 }, rearCamera: { megapixel: 108 },
                frontCamera: { megapixel: 40 }, batteryCapacity: 5000, operatingSystem: "Android 14",
                fastCharging: "45W Super Fast Charging", specialFeatures: ["Fingerprint Sensor", "IP68 Water Resistance"],
            },
            samsung_Galaxy_S51: {
                brand: "Samsung", model: "Galaxy S51 Pro", displaySize: 7.2, displayResolution: "3088x1440",
                processor: "Snapdragon 9 Gen 4", memory: { ram: 8, storage: 128 }, rearCamera: { megapixel: 112 },
                frontCamera: { megapixel: 40 }, batteryCapacity: 8000, operatingSystem: "Android 11",
                fastCharging: "45W Super Fast Charging", specialFeatures: ["Fingerprint Sensor", "IP68 Water Resistance"],
            },
        }
    };

    document.getElementById("brand").addEventListener("change", function () {
        let brand = this.value;
        let modelSelect = document.getElementById("model");

        modelSelect.innerHTML = `<option value="">Select Model</option>`;

        if (brand !== "") {
            for (let model in mobiles[brand]) {
                modelSelect.innerHTML += `<option value="${model}">${model}</option>`;
            }
        }

        document.getElementById("result").innerHTML = "";
    });

    document.getElementById("showBtn").addEventListener("click", function () {
        let brand = document.getElementById("brand").value;
        let model = document.getElementById("model").value;

        if (brand === "" || model === "") {
            alert("Please select brand and model");
            return;
        }

        let mobile = mobiles[brand][model];

        document.getElementById("result").innerHTML = `
            <div class="result-box">
                <h3>${model}</h3>
                <p><b>Brand:</b> ${mobile.brand}</p>
                <p><b>Processor:</b> ${mobile.processor}</p>
                <p><b>RAM:</b> ${mobile.memory?.ram || "N/A"} GB</p>
                <p><b>Storage:</b> ${mobile.memory?.storage || "N/A"} GB</p>
                <p><b>Battery:</b> ${mobile.battery || mobile.batteryCapacity || "N/A"} mAh</p>
                <p><b>Operating System:</b> ${mobile.operatingSystem || "N/A"}</p>
            </div>
        `;
    });