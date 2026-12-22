import { HOUSE } from '@/components/draft/house';

/** The same house at four moments: measured, drawn, built, lived in. */
export type HouseMoment = 1 | 2 | 3 | 4;

export function HouseSketch({ moment }: { moment: HouseMoment }) {
  return (
    <svg aria-hidden="true" viewBox="420 20 1030 720" className="house-sketch w-full">
      {moment >= 3 &&
        HOUSE.faces.map(({ tone, path }, index) => (
          <path
            key={path}
            className="house-face"
            data-shade={tone}
            style={{ '--order': index }}
            d={path}
          />
        ))}

      {moment === 1 ? (
        <>
          {HOUSE.edges.map((path) => (
            <path key={path} className="house-guide" d={path} />
          ))}
          {HOUSE.corners.map(([x, y], index) => (
            <path
              key={index}
              className="house-corner"
              style={{ '--order': index }}
              d={`M${x - 14} ${y}h28M${x} ${y - 14}v28`}
            />
          ))}
        </>
      ) : (
        [...HOUSE.edges, ...HOUSE.windows].map((path, index) => (
          <path
            key={path}
            className="drawing-line"
            pathLength={1}
            style={{ '--order': index }}
            d={path}
          />
        ))
      )}

      {moment === 4 &&
        HOUSE.windows.map((path, index) => (
          <path
            key={path}
            className="house-light"
            style={{ '--order': index }}
            d={path}
          />
        ))}
    </svg>
  );
}
