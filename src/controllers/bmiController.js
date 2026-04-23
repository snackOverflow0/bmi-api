import {
  saveBMI,
  getAllBMI
} from "../models/bmiModel.js"

// CREATE + CALCULATE BMI
export const calculateBMI = async (req, res) => {
  try {
    const { height, weight } = req.body
    
    if(weight === undefined || height === undefined){
      return res.status(400).json({ error: "Weight and Height are required" })
    }

    if(typeof weight !== "number" || typeof height !== "number"){
      return res.status(400).json({ error: "Must be numbers" })
    }

    if(weight <= 0 || height <= 0){
      return res.status(400).json({ error: "Invalid values" })
    }

    const bmi = weight / (height * height)

    let category
    if(bmi < 18.5) category = "Underweight"
    if(bmi < 25) category = "Normal Weight"
    if(bmi < 30) category = "Overweight"
    else category = "Obese"

    const record = await saveBMI(
      weight,
      height,
      Number(bmi.toFixed(2)),
      category
    );

    res.status(201).json({
      message: "BMI calculated and saved",
      data: record
    })

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// GET ALL BMI RECORDS
export const fetchBMI = async (req, res) => {
  try {
    const records = await getAllBMI()
    res.json(records)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}