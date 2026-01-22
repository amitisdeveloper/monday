export class KanbanController {
  constructor(complaintRepository) {
    this.complaintRepository = complaintRepository
  }

  async getComplaints(req, res) {
    try {
      const complaints = await this.complaintRepository.getAll()
      res.json(complaints)
    } catch (error) {
      console.error('Error fetching complaints:', error)
      res.status(500).json({ error: 'Failed to fetch complaints' })
    }
  }

  async updateComplaintStatus(req, res) {
    try {
      const { id } = req.params
      const { status } = req.body

      if (!status) {
        return res.status(400).json({ error: 'Status is required' })
      }

      const complaint = await this.complaintRepository.updateStatus(id, status)
      res.json(complaint)
    } catch (error) {
      console.error('Error updating complaint status:', error)
      res.status(500).json({ error: 'Failed to update complaint status' })
    }
  }
}
