using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BugAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BugController : ControllerBase
    {
        private static List<Bug> bugs = new List<Bug>();

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(bugs);
        }

        [HttpPost]
        public IActionResult Post([FromBody] Bug bug)
        {
            bug.Id = bugs.Count == 0 ? 1 : bugs.Max(b => b.Id) + 1;

            bug.CreatedAt = DateTime.Now;

            if (string.IsNullOrEmpty(bug.Priority))
                bug.Priority = "Medium";

            bugs.Add(bug);

            return Ok(bug);
        }

        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Bug updatedBug)
        {
            var bug = bugs.FirstOrDefault(b => b.Id == id);

            if (bug == null)
                return NotFound();

            bug.Title = updatedBug.Title;
            bug.Description = updatedBug.Description;
            bug.Status = updatedBug.Status;
            bug.Priority = updatedBug.Priority;

            return Ok(bug);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var bug = bugs.FirstOrDefault(b => b.Id == id);

            if (bug == null)
                return NotFound();

            bugs.Remove(bug);

            return Ok(new { message = "Deleted" });
        }
    }

    public class Bug
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string Status { get; set; }
        public string Priority { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}