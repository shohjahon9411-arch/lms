import cotegoryService from "../services/cotegories.js";

class CotegoriyController {
  async addTeacher(req, res) {
    let resData = await cotegoriyService.addTeacher(req);
    return res.status(resData.status).json(resData);
  }

  async getAllCotigoriy(req, res) {
    let resData = await cotegoriyService.getAllCotigoriy();

    return res.status(resData.status).json(resData);
  }

  async updateCotegories(req, res) {
    let resData = await cotegoriyService.updateCotegoriy(req);

    return res.status(resData.status).json(resData);
  }

  async deleteTeacher(req, res) {
    let resData = await cotegoriyService.deletecotegories(req);

    return res.status(resData.status).json(resData);
  }
}

const CotegoriyController = new CotegoriyController();
export default CotegoriyController;
