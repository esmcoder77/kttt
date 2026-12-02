import Course from "../models/Course.js"
class CourseController {

  async GetAll(req, res) {
    try {
      const Course = await Course.find()
      res.status(200).json(Course)
    } catch (error) {
      res.status(500).json("Ошибка при получении курсов: " + error)
    }
  }

  async GetOne(req,res){
    try {
      const {id} = req.params
      const course = await Course.findById(id)
      if (!course) {
        res.status(404).json("Курсы не найдены")
      }
      res.status(200).json(course)
    } catch (err) {
      res.status(500).json("Ошибка при получении курсов: " + err)
    }
  }


  async Create(req, res) {
    try {
      const { title, description, cover, price, level, userId } = req.body;
      const Course = await Course.create({
        title, description, cover, price, level, userId
      })

      res.status(200).json(Course)
    } catch (err) {
      res.status(500).json("Ошибка при создании Курса: ", + err)
    }
  }

  async Patch(req,res){
    try {
      const {id} = req.params
      const { title, description, cover, price, level, userId } = req.body;
      const Cource = await Course.findByIdAndUpdate(id,{ title, description, cover, price, level, userId }, {new:true} )
      if (!Cource) {
        res.status(404).json("Курсы не найдены")
      }
      res.status(200).json("Успешно изменен")
    } catch (err) {
      console.log(err);
      
      res.status(500).json("Ошибка при изменении Курса: " + err)
    }
  }

  async Delete(req,res){
    try {
      const {id} = req.params
      const course = await Course.findByIdAndDelete(id)
      if (!course) {
        res.status(404).json("Курсы не найдены")
      }
      res.status(200).json("Успешно удален")
    } catch (err) {
      res.status(500).json("Ошибка при удалении Курса: " + err)
    }
  }
}

export default new CourseController();
