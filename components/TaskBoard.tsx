"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Trash2,
  Plus,
  CheckCircle2,
  Circle,
  Calendar,
} from "lucide-react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  // Fetch tasks
  useEffect(() => {
    setIsLoading(true);
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .finally(() => setIsLoading(false));
  }, []);

  // Create task
  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      if (res.ok) {
        const newTask = await res.json();
        setTasks((prev) => [newTask, ...prev]);
        setTitle("");
      }
    } finally {
      setIsLoading(false);
    }
  }

  // Toggle complete
  async function toggleTask(id: string, completed: boolean) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });

    if (res.ok) {
      const updated = await res.json();
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: updated.completed } : t
        )
      );
    }
  }

  // Delete task
  async function deleteTask(id: string) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Your Tasks</h2>
          <div className="flex gap-3 text-sm">
            <span className="text-slate-600">{stats.total} total</span>
            <span className="text-emerald-600 font-medium">
              {stats.completed} completed
            </span>
            <span className="text-amber-600 font-medium">
              {stats.pending} pending
            </span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
            className={filter === "all" ? "bg-slate-900" : ""}
          >
            All
          </Button>
          <Button
            variant={filter === "pending" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("pending")}
            className={
              filter === "pending" ? "bg-amber-600 hover:bg-amber-700" : ""
            }
          >
            Pending
          </Button>
          <Button
            variant={filter === "completed" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("completed")}
            className={
              filter === "completed"
                ? "bg-emerald-600 hover:bg-emerald-700"
                : ""
            }
          >
            Done
          </Button>
        </div>
      </div>

      {/* Create Task Form */}
      <Card className="border-0 bg-white/50 backdrop-blur-sm shadow-sm">
        <form onSubmit={addTask} className="p-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Input
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-11 bg-white/80 border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              disabled={!title.trim() || isLoading}
              className="h-11 px-6 bg-slate-900 hover:bg-slate-800"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </div>
        </form>
      </Card>

      {/* Task List */}
      <div className="space-y-3">
        {isLoading && tasks.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
          </div>
        ) : filteredTasks.length === 0 ? (
          <Card className="border-0 bg-white/30 backdrop-blur-sm">
            <div className="p-12 text-center">
              <div className="mb-4">
                {filter === "all" ? (
                  <Circle className="h-12 w-12 text-slate-400 mx-auto" />
                ) : filter === "pending" ? (
                  <Calendar className="h-12 w-12 text-slate-400 mx-auto" />
                ) : (
                  <CheckCircle2 className="h-12 w-12 text-slate-400 mx-auto" />
                )}
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">
                {filter === "all" && "No tasks yet"}
                {filter === "pending" && "No pending tasks"}
                {filter === "completed" && "No completed tasks"}
              </h3>
              <p className="text-slate-600">
                {filter === "all" && "Create your first task to get started"}
                {filter === "pending" && "All caught up! Great work."}
                {filter === "completed" &&
                  "Complete some tasks to see them here"}
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid gap-3">
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                className={`
                  border-0 bg-white/60 backdrop-blur-sm shadow-sm 
                  hover:shadow-md transition-all duration-200 
                  hover:bg-white/80 group
                  ${task.completed ? "opacity-75" : ""}
                `}
              >
                <div className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Checkbox */}
                    <div className="flex-shrink-0">
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={(checked) =>
                          toggleTask(task.id, checked === true)
                        }
                        className="h-5 w-5"
                      />
                    </div>

                    {/* Task Content */}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`
                        text-slate-900 transition-all duration-200
                        ${
                          task.completed
                            ? "line-through text-slate-500"
                            : "group-hover:text-slate-700"
                        }
                      `}
                      >
                        {task.title}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <div className="flex-shrink-0">
                      <Badge
                        variant={task.completed ? "secondary" : "default"}
                        className={`
                          ${
                            task.completed
                              ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                              : "bg-amber-100 text-amber-700 border-amber-200"
                          }
                        `}
                      >
                        {task.completed ? "Done" : "Pending"}
                      </Badge>
                    </div>

                    {/* Delete Button */}
                    <div className="flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTask(task.id)}
                        className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Progress Indicator */}
      {tasks.length > 0 && (
        <Card className="border-0 bg-white/40 backdrop-blur-sm">
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">
                Progress
              </span>
              <span className="text-sm text-slate-600">
                {stats.completed} of {stats.total} completed
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width:
                    tasks.length > 0
                      ? `${(stats.completed / stats.total) * 100}%`
                      : "0%",
                }}
              ></div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
