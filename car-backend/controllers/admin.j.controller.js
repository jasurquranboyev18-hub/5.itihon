const Car = require("../models/car.model");

//  mashina qo‘shish
exports.createCar = async (req, res) => {
  try {
    const {
      brandId,
      modelName,
      description,
      color,
      motor,
      gearbox,
      tinting,
      year,
      distance,
      price
    } = req.body;

    if (
      !brandId || !modelName || !description || !color ||
      !motor || !gearbox || tinting === undefined ||
      !year || !distance || !price
    ) {
      return res.status(400).json({
        message: "Hamma joy to‘ldirilishi shart"
      });
    }

    const car = await Car.create({
      brandId,
      modelName,
      description,
      color,
      motor,
      gearbox,
      tinting,
      year,
      distance,
      price,
      images: {
        interior: req.files.interior[0].filename,
        exterior: req.files.exterior[0].filename,
        model: req.files.model[0].filename
      }
    });

    res.json({
      message: "Mashina muvaffaqiyatli qo‘shildi",
      car
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//360 ichki rasm qo‘shish
exports.addInterior360 = async (req, res) => {
  try {
    if (!req.body.carId || !req.file) {
      return res.status(400).json({
        message: "carId va rasm majburiy"
      });
    }

    const car = await Car.findByIdAndUpdate(
      req.body.carId,
      { interior360: req.file.filename },
      { new: true }
    );

    if (!car) {
      return res.status(404).json({ message: "Mashina topilmadi" });
    }

    res.json({
      message: "360 ichki rasm qo‘shildi",
      car
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
