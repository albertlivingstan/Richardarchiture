import React, { useState } from "react";
import { ROOM_TABS } from "../data/studioData";
import "./RoomSwitcher.css";

export const RoomSwitcher: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(ROOM_TABS[0].id);
  const activeTab =
    ROOM_TABS.find((tab) => tab.id === activeId) ?? ROOM_TABS[0];

  return (
    <section id="spaces" className="room-switcher container reveal">
      <div className="room-switcher__frame">
        {ROOM_TABS.map((tab) => (
          <img
            key={tab.id}
            src={tab.image}
            alt={`${tab.projectTitle} — ${tab.label}`}
            className={`room-switcher__img ${
              tab.id === activeId ? "is-active" : ""
            }`}
          />
        ))}

        <div className="room-switcher__scrim" />

        <div className="room-switcher__tabs-wrap">
          <ul className="room-switcher__tabs" role="tablist">
            {ROOM_TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <li key={tab.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`room-switcher__tab ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() => setActiveId(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="room-switcher__caption">
          <span className="room-switcher__project">
            {activeTab.projectTitle} · {activeTab.location}
          </span>
          <p className="room-switcher__desc">{activeTab.caption}</p>
        </div>
      </div>
    </section>
  );
};
