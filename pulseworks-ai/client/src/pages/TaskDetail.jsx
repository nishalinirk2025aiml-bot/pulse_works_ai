import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  FileImage,
  Paperclip,
  Send,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";

import { Button, Spinner } from "../components/UI";
import api from "../services/api";

const pretty = (bytes) =>
  bytes < 1024 ? `${bytes} B` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [summary, setSummary] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    api
      .get(`/tasks/${id}`)
      .then((response) => setTask(response.data.task))
      .catch(() => navigate("/"));
  }, [id, navigate]);

  async function patch(data) {
    const response = await api.patch(`/tasks/${id}`, data);
    setTask(response.data.task);
  }

  async function upload(files) {
    for (const file of files) {
      if (!["image/png", "image/jpeg"].includes(file.type)) {
        alert("Only PNG and JPG images are accepted.");
        continue;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("Each file must be 5 MB or smaller.");
        continue;
      }

      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await api.post(`/tasks/${id}/attachments`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setTask(response.data.task);
      } catch (error) {
        alert(String(error));
      }
    }
  }

  async function removeAttachment(attachment) {
    const response = await api.delete(
      `/tasks/${id}/attachments/${attachment._id}`,
    );
    setTask(response.data.task);
  }

  async function deleteTask() {
    if (confirm("Delete this task permanently?")) {
      await api.delete(`/tasks/${id}`);
      navigate("/");
    }
  }

  function askQuestion(event) {
    event.preventDefault();
    setAnswer(
      question.trim()
        ? `Based on this task: ${task.description || task.title}. Your question was "${question}". This demo does not extract content from image attachments yet.`
        : "Enter a question first.",
    );
  }

  if (!task) {
    return (
      <div className="grid min-h-64 place-items-center">
        <Spinner />
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft size={17} /> Back to tasks
      </button>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                {task.status}
              </span>
              <span className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                {task.priority} priority
              </span>
            </div>
            <select
              className="field w-auto text-sm"
              value={task.status}
              onChange={(event) => patch({ status: event.target.value })}
            >
              {["To do", "Doing", "Done"].map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          <h1 className="mt-5 break-words text-3xl font-extrabold tracking-tight">
            {task.title}
          </h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <CalendarDays size={15} /> Due{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "not set"}
            <span className="mx-1">-</span>
            Updated {new Date(task.updatedAt).toLocaleDateString()}
          </div>

          <div className="my-7 h-px bg-slate-100" />
          <h2 className="mb-2 font-bold">Description</h2>
          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
            {task.description || "No description has been added to this task."}
          </p>

          <div className="mt-8 rounded-2xl border border-slate-100 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-bold">Attachments</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Images · PNG or JPG · Up to 5 MB each
                </p>
              </div>
              <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <Paperclip size={17} />
              </span>
            </div>

            <label
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                upload(event.dataTransfer.files);
              }}
              className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-4 py-7 text-center hover:bg-indigo-50"
            >
              <Upload className="mb-2 text-indigo-500" size={24} />
              <span className="text-sm font-semibold text-slate-700">
                Drop PNG / JPG here
              </span>
              <span className="mt-1 text-xs text-slate-400">
                or click to browse files
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg"
                multiple
                className="hidden"
                onChange={(event) => upload(event.target.files)}
              />
            </label>

            <div className="mt-3 space-y-2">
              {task.attachments?.map((attachment) => (
                <div
                  key={attachment._id}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
                >
                  <div className="rounded-lg bg-white p-2 text-indigo-600">
                    <FileImage size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {attachment.originalName}
                    </p>
                    <p className="text-xs text-slate-400">
                      {pretty(attachment.size)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeAttachment(attachment)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex justify-end">
            <Button variant="danger" onClick={deleteTask}>
              <Trash2 size={16} /> Delete task
            </Button>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-5">
            <div className="flex items-center gap-2 text-indigo-700">
              <Sparkles size={18} />
              <h2 className="font-bold">AI Summary</h2>
              <span className="ml-auto rounded-full bg-white/70 px-2 py-1 text-[9px] font-bold uppercase">
                Demo
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Get a quick overview of this task and its context.
            </p>
            <Button
              className="mt-4 w-full"
              onClick={() =>
                setSummary(
                  `${task.title}

Status: ${task.status} · Priority: ${task.priority}

${task.description || "No task description available."}

Attachments: ${task.attachments?.length || 0}`,
                )
              }
            >
              <Sparkles size={15} /> Summarise
            </Button>
            {summary && (
              <p className="mt-4 whitespace-pre-wrap rounded-xl bg-white/80 p-3 text-sm leading-6 text-slate-600">
                {summary}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-sky-50 p-2 text-sky-600">
                <Send size={16} />
              </div>
              <h2 className="font-bold">Ask your documents</h2>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              Ask a question about the task context. This demo answers from the
              task description and file names.
            </p>
            <form onSubmit={askQuestion} className="mt-4">
              <textarea
                className="field min-h-24 text-sm"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="What should I know about this task?"
              />
              <Button className="mt-2 w-full" type="submit">
                Ask <Send size={14} />
              </Button>
            </form>
            {answer && (
              <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                <p>{answer}</p>
                <p className="mt-2 border-t border-slate-200 pt-2 text-[10px] text-slate-400">
                  Source: Task description · demo response
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
